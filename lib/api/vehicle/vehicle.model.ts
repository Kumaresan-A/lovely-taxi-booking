import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { and, eq, like, or } from "drizzle-orm";
import { simpleDeepCopy } from "../../helpers/common.helpers";
import { db } from "../db/connection";
import { vehicles } from "../db/tables/vehicles";

// Type for vehicle row (adjust as needed)
export type Vehicle = InferSelectModel<typeof vehicles>;
export type NewVehicle = InferInsertModel<typeof vehicles>;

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

  console.log("Input data:", formatted);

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
        console.log(
          `Formatting ${field}:`,
          formatted[field],
          "→",
          formattedDate
        );
        formatted[field] = formattedDate;
      }
    });
  } catch (error) {
    console.error("Error formatting dates:", error);
  }

  console.log("formatted two", formatted);
  return formatted;
};

// Create a new vehicle
export const createVehicle = async (
  vehicleData: NewVehicle
): Promise<Vehicle | null> => {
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
): Promise<Vehicle | null> => {
  const [vehicle] = await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.license_plate_number, licensePlate))
    .limit(1);
  return vehicle || null;
};

// Find vehicle by ID
export const findVehicleById = async (id: number): Promise<Vehicle | null> => {
  const [vehicle] = await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.id, Number(id)))
    .limit(1);
  return vehicle || null;
};

// Update vehicle by ID
export const updateVehicle = async (
  id: number,
  updateData: Partial<NewVehicle>
): Promise<Vehicle | null> => {
  // Check for license plate conflict if it's being updated
  if (updateData.license_plate_number) {
    const existingVehicle = await findVehicleByLicensePlate(
      updateData.license_plate_number
    );

    if (existingVehicle && existingVehicle.id !== id) {
      console.log("condition applied", true);
      throw new Error("License plate number already exists");
    }
  }

  // Format dates before update
  console.log("updateData", updateData);
  const formattedData = formatVehicleDates(updateData);
  console.log("formattedData", formattedData);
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
export interface ListVehiclesParams {
  search?: string;
  page?: number;
  limit?: number;
}
export const listVehicles = async ({
  search = "",
  page = 1,
  limit = 10,
}: ListVehiclesParams): Promise<{ result: Vehicle[]; totalCount: number }> => {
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
  const baseQuery = db.select().from(vehicles);
  const filteredQuery =
    conditions.length > 0 ? baseQuery.where(and(...conditions)) : baseQuery;
  const allResults = await filteredQuery;
  const totalCount = allResults.length;
  const paginatedQuery = filteredQuery.limit(limit).offset(offset);
  const result = await paginatedQuery;
  return { result, totalCount };
};
