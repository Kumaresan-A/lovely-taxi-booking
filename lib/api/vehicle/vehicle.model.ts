import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { and, eq, like, or } from "drizzle-orm";

import { simpleDeepCopy } from "../../helpers/common.helpers";
import { db } from "../db/connection";
import { vehicleTypes } from "../db/tables/vehicle-type.table";
import { vehicles } from "../db/tables/vehicles.table";

// Type for vehicle row (adjust as needed)
export type IVehicle = InferSelectModel<typeof vehicles>;
export type INewVehicle = InferInsertModel<typeof vehicles>;

// Format date fields for database insertion
const formatVehicleDates = (data: any) => {
  const formatted = simpleDeepCopy(data);
  const dateFields = [
    "date_of_purchase",
    "registration_end_date",
    "tax_paid_until",
    "commercial_permit_end_date",
    "fitness_expiry_date",
    "insurance_expiry_date",
    "puc_expiry_date",
  ];

  try {
    dateFields.forEach((field) => {
      if (formatted[field] && formatted[field] !== null) {
        let dateValue;

        if (formatted[field] instanceof Date) {
          dateValue = formatted[field];
        } else if (typeof formatted[field] === "string") {
          // Remove any timezone offset to avoid date shifting
          const dateStr = formatted[field].split("T")[0];
          dateValue = new Date(dateStr);
        } else {
          console.log(`Skipping invalid date for ${field}:`, formatted[field]);
          return;
        }

        if (isNaN(dateValue.getTime())) {
          console.log(`Invalid date for ${field}:`, formatted[field]);
          return;
        }

        const formattedDate = dateValue.toISOString().split("T")[0];
        formatted[field] = formattedDate;
      }
    });
  } catch (error) {
    console.error("Error formatting dates:", error);
  }

  return formatted;
};

// Create a new vehicle
export const createVehicle = async (
  vehicleData: INewVehicle
): Promise<IVehicle | null> => {
  // Format dates before insertion
  const formattedData = formatVehicleDates(vehicleData);

  try {
    await db.insert(vehicles).values(formattedData);
    // Fetch the newly created vehicle by license plate (assumed unique)
    return findVehicleByLicensePlate(vehicleData.license_plate_number);
  } catch (error) {
    console.error("Error creating vehicle:", error);
    throw new Error("Failed to create vehicle in database");
  }
};

// Find vehicle by license plate
export const findVehicleByLicensePlate = async (
  licensePlate: string
): Promise<IVehicle | null> => {
  const [vehicle] = await db
    .select({
      id: vehicles.id,
      license_plate_number: vehicles.license_plate_number,
      color: vehicles.color,
      model: vehicles.model,
      year: vehicles.year,
      date_of_purchase: vehicles.date_of_purchase,
      owner_name: vehicles.owner_name,
      owner_surname: vehicles.owner_surname,
      registration_end_date: vehicles.registration_end_date,
      tax_paid_until: vehicles.tax_paid_until,
      commercial_permit_end_date: vehicles.commercial_permit_end_date,
      fitness_expiry_date: vehicles.fitness_expiry_date,
      insurance_expiry_date: vehicles.insurance_expiry_date,
      puc_expiry_date: vehicles.puc_expiry_date,
      status: vehicles.status,
      is_active: vehicles.is_active,
      created_at: vehicles.created_at,
      updated_at: vehicles.updated_at,
      vehicle_type_id: vehicles.vehicle_type_id,
      vehicle_type: {
        id: vehicleTypes.id,
        name: vehicleTypes.name,
        description: vehicleTypes.description,
        base_fare: vehicleTypes.base_fare,
        per_km_rate: vehicleTypes.per_km_rate,
        per_hour_rate: vehicleTypes.per_hour_rate,
      },
    })
    .from(vehicles)
    .leftJoin(vehicleTypes, eq(vehicles.vehicle_type_id, vehicleTypes.id))
    .where(eq(vehicles.license_plate_number, licensePlate))
    .limit(1);
  return vehicle || null;
};

// Find vehicle by ID
export const findVehicleById = async (id: number): Promise<IVehicle | null> => {
  const [vehicle] = await db
    .select({
      id: vehicles.id,
      license_plate_number: vehicles.license_plate_number,
      color: vehicles.color,
      model: vehicles.model,
      year: vehicles.year,
      date_of_purchase: vehicles.date_of_purchase,
      owner_name: vehicles.owner_name,
      owner_surname: vehicles.owner_surname,
      registration_end_date: vehicles.registration_end_date,
      tax_paid_until: vehicles.tax_paid_until,
      commercial_permit_end_date: vehicles.commercial_permit_end_date,
      fitness_expiry_date: vehicles.fitness_expiry_date,
      insurance_expiry_date: vehicles.insurance_expiry_date,
      puc_expiry_date: vehicles.puc_expiry_date,
      status: vehicles.status,
      is_active: vehicles.is_active,
      created_at: vehicles.created_at,
      updated_at: vehicles.updated_at,
      vehicle_type_id: vehicles.vehicle_type_id,
      vehicle_type: {
        id: vehicleTypes.id,
        name: vehicleTypes.name,
        description: vehicleTypes.description,
        base_fare: vehicleTypes.base_fare,
        per_km_rate: vehicleTypes.per_km_rate,
        per_hour_rate: vehicleTypes.per_hour_rate,
      },
    })
    .from(vehicles)
    .leftJoin(vehicleTypes, eq(vehicles.vehicle_type_id, vehicleTypes.id))
    .where(eq(vehicles.id, Number(id)))
    .limit(1);
  return vehicle || null;
};

// Update vehicle by ID
export const updateVehicle = async (
  id: number,
  updateData: Partial<INewVehicle>
): Promise<IVehicle | null> => {
  // Check for license plate conflict if it's being updated
  if (updateData.license_plate_number) {
    const existingVehicle = await findVehicleByLicensePlate(
      updateData.license_plate_number
    );

    if (existingVehicle && existingVehicle.id !== id) {
      throw new Error("License plate number already exists");
    }
  }

  // Format dates before update
  const formattedData = formatVehicleDates(updateData);
  await db
    .update(vehicles)
    .set(formattedData)
    .where(eq(vehicles.id, Number(id)));
  return findVehicleById(id);
};

// Delete vehicle by ID
export const deleteVehicle = async (id: number): Promise<void> => {
  await db.delete(vehicles).where(eq(vehicles.id, Number(id)));
};

// List vehicles with optional search, pagination
export interface IListVehiclesParams {
  page?: number;
  limit?: number;
  search?: string;
  model?: string;
  status?: string;
  isActive?: string;
}
export const listVehicles = async ({
  page = 1,
  limit = 10,
  search = "",
  model = "",
  status = "",
  isActive = "",
}: IListVehiclesParams): Promise<{
  result: IVehicle[];
  totalCount: number;
}> => {
  const offset = (page - 1) * limit;
  const conditions = [];
  if (search) {
    const searchTerm = `%${search}%`;
    conditions.push(
      or(
        like(vehicles.license_plate_number, searchTerm),
        like(vehicles.model, searchTerm),
        like(vehicles.owner_name, searchTerm),
        like(vehicles.owner_surname, searchTerm)
      )
    );
  }
  if (model) {
    conditions.push(or(eq(vehicles.model, model)));
  }
  if (status) {
    conditions.push(or(eq(vehicles.status, status)));
  }

  if (isActive) {
    conditions.push(or(eq(vehicles.is_active, isActive === "yes" ? 1 : 0)));
  }

  const baseQuery = db
    .select({
      id: vehicles.id,
      license_plate_number: vehicles.license_plate_number,
      color: vehicles.color,
      model: vehicles.model,
      year: vehicles.year,
      date_of_purchase: vehicles.date_of_purchase,
      owner_name: vehicles.owner_name,
      owner_surname: vehicles.owner_surname,
      registration_end_date: vehicles.registration_end_date,
      tax_paid_until: vehicles.tax_paid_until,
      commercial_permit_end_date: vehicles.commercial_permit_end_date,
      fitness_expiry_date: vehicles.fitness_expiry_date,
      insurance_expiry_date: vehicles.insurance_expiry_date,
      puc_expiry_date: vehicles.puc_expiry_date,
      status: vehicles.status,
      is_active: vehicles.is_active,
      created_at: vehicles.created_at,
      updated_at: vehicles.updated_at,
      vehicle_type_id: vehicles.vehicle_type_id,
      vehicle_type: {
        id: vehicleTypes.id,
        name: vehicleTypes.name,
        description: vehicleTypes.description,
        base_fare: vehicleTypes.base_fare,
        per_km_rate: vehicleTypes.per_km_rate,
        per_hour_rate: vehicleTypes.per_hour_rate,
      },
    })
    .from(vehicles)
    .leftJoin(vehicleTypes, eq(vehicles.vehicle_type_id, vehicleTypes.id));

  const filteredQuery =
    conditions.length > 0 ? baseQuery.where(and(...conditions)) : baseQuery;
  const allResults = await filteredQuery;
  const totalCount = allResults.length;
  const paginatedQuery = filteredQuery.limit(limit).offset(offset);
  const result = await paginatedQuery;
  return { result, totalCount };
};
