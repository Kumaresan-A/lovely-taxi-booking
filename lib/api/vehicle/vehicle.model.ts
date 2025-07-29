import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { and, eq, like, or } from 'drizzle-orm';
import { db } from '../db/connection';
import { vehicles } from '../db/tables/vehicles';

// Type for vehicle row (adjust as needed)
export type Vehicle = InferSelectModel<typeof vehicles>;
export type NewVehicle = InferInsertModel<typeof vehicles>;

// Format date fields for database insertion
const formatVehicleDates = (data: any) => {
  const formatted = { ...data };
  const dateFields = [
    'date_of_purchase',
    'registration_end_date',
    'tax_paid_until',
    'commercial_permit_end_date',
    'fitness_expiry_date',
    'insurance_expiry_date',
    'puc_expiry_date'
  ];

  dateFields.forEach(field => {
    if (formatted[field] && formatted[field] instanceof Date) {
      formatted[field] = formatted[field].toISOString().split('T')[0];
    }
  });

  return formatted;
};

// Create a new vehicle
export const createVehicle = async (vehicleData: NewVehicle): Promise<Vehicle | null> => {
  // Format dates before insertion
  const formattedData = formatVehicleDates(vehicleData);
  
  try {
    await db.insert(vehicles).values(formattedData);
    // Fetch the newly created vehicle by license plate (assumed unique)
    return findVehicleByLicensePlate(vehicleData.license_plate_number);
  } catch (error) {
    console.error('Error creating vehicle:', error);
    throw new Error('Failed to create vehicle in database');
  }
};

// Find vehicle by license plate
export const findVehicleByLicensePlate = async (licensePlate: string): Promise<Vehicle | null> => {
  const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.license_plate_number, licensePlate)).limit(1);
  return vehicle || null;
};

// Find vehicle by ID
export const findVehicleById = async (id: number): Promise<Vehicle | null> => {
  const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, Number(id))).limit(1);
  return vehicle || null;
};

// Update vehicle by ID
export const updateVehicle = async (id: number, updateData: Partial<NewVehicle>): Promise<Vehicle | null> => {
  await db.update(vehicles).set(updateData).where(eq(vehicles.id, Number(id)));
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
export const listVehicles = async ({ search = '', page = 1, limit = 10 }: ListVehiclesParams): Promise<{ result: Vehicle[]; totalCount: number }> => {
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
  const filteredQuery = conditions.length > 0
    ? baseQuery.where(and(...conditions))
    : baseQuery;
  const allResults = await filteredQuery;
  const totalCount = allResults.length;
  const paginatedQuery = filteredQuery.limit(limit).offset(offset);
  const result = await paginatedQuery;
  return { result, totalCount };
};
