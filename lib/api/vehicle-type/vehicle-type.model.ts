import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { and, eq, like, or } from "drizzle-orm";

import { db } from "../db/connection";
import { vehicleTypes } from "../db/tables/vehicle-type.table";

// Type for vehicle type row
export type IVehicleType = InferSelectModel<typeof vehicleTypes>;
export type INewVehicleType = InferInsertModel<typeof vehicleTypes>;

// Create a new vehicle type
export const createVehicleType = async (
  data: INewVehicleType
): Promise<IVehicleType | null> => {
  try {
    await db.insert(vehicleTypes).values(data);
    // Fetch the newly created vehicle type by name (assumed unique)
    return findVehicleTypeByName(data.name);
  } catch (error) {
    console.error("Error creating vehicle type:", error);
    throw new Error("Failed to create vehicle type in database");
  }
};

// Find vehicle type by name
export const findVehicleTypeByName = async (
  name: string
): Promise<IVehicleType | null> => {
  const [vehicleType] = await db
    .select()
    .from(vehicleTypes)
    .where(eq(vehicleTypes.name, name))
    .limit(1);
  return vehicleType || null;
};

// Find vehicle type by ID
export const findVehicleTypeById = async (
  id: number
): Promise<IVehicleType | null> => {
  const [vehicleType] = await db
    .select()
    .from(vehicleTypes)
    .where(eq(vehicleTypes.id, Number(id)))
    .limit(1);
  return vehicleType || null;
};

// Update vehicle type by ID
export const updateVehicleType = async (
  id: number,
  updateData: Partial<INewVehicleType>
): Promise<IVehicleType | null> => {
  // Check for name conflict if it's being updated
  if (updateData.name) {
    const existingType = await findVehicleTypeByName(updateData.name);
    if (existingType && existingType.id !== id) {
      throw new Error("Vehicle type name already exists");
    }
  }

  await db
    .update(vehicleTypes)
    .set(updateData)
    .where(eq(vehicleTypes.id, Number(id)));
  return findVehicleTypeById(id);
};

// Delete vehicle type by ID
export const deleteVehicleType = async (id: number): Promise<void> => {
  await db.delete(vehicleTypes).where(eq(vehicleTypes.id, Number(id)));
};

// List vehicle types with optional search, pagination
export interface ListVehicleTypesParams {
  search?: string;
  page?: number;
  limit?: number;
  is_active?: boolean;
}

export const listVehicleTypes = async ({
  search = "",
  page = 1,
  limit = 10,
  is_active,
}: ListVehicleTypesParams = {}): Promise<{
  result: IVehicleType[];
  totalCount: number;
}> => {
  const offset = (page - 1) * limit;
  const conditions = [];

  if (search) {
    const searchTerm = `%${search}%`;
    conditions.push(
      or(
        like(vehicleTypes.name, searchTerm),
        like(vehicleTypes.description, searchTerm)
      )
    );
  }

  if (typeof is_active === "boolean") {
    conditions.push(eq(vehicleTypes.is_active, is_active));
  }

  const baseQuery = db.select().from(vehicleTypes);
  const filteredQuery =
    conditions.length > 0 ? baseQuery.where(and(...conditions)) : baseQuery;
  const allResults = await filteredQuery;
  const totalCount = allResults.length;
  const paginatedQuery = filteredQuery.limit(limit).offset(offset);
  const result = await paginatedQuery;

  return { result, totalCount };
};
