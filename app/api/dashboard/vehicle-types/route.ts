import { NextResponse } from "next/server";

import {
  createVehicleTypeController,
  deleteVehicleTypeController,
  listVehicleTypesController,
  updateVehicleTypeController,
} from "@/lib/api/vehicle-type/vehicle-type.controller";
import { requireAuth } from "../../../../lib/api/auth/requireAuth";

// GET: List vehicle types with optional pagination and search
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const search = searchParams.get("search") || "";
    const is_activeParam = searchParams.get("is_active");
    const is_active =
      is_activeParam === null ? undefined : is_activeParam === "true";

    const { result, totalCount } = await listVehicleTypesController({
      search,
      page,
      limit,
      is_active,
    });

    return NextResponse.json({
      success: true,
      data: result,
      pagination: {
        total: totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch vehicle types",
        error:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.message
              : error
            : undefined,
      },
      { status: 500 },
    );
  }
}

// POST: Create a new vehicle type
export async function POST(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const body = await request.json();
    const newVehicleType = await createVehicleTypeController(body);

    return NextResponse.json(
      {
        success: true,
        data: newVehicleType,
        message: "Vehicle type created successfully!",
      },
      { status: 201 },
    );
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: error.errors.map((e: any) => ({
            path: e.path.join("."),
            message: e.message,
          })),
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create vehicle type",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}

// PUT: Update a vehicle type
export async function PUT(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { id, ...updateData } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle type ID is required" },
        { status: 400 },
      );
    }

    const updatedType = await updateVehicleTypeController(
      Number(id),
      updateData,
    );

    return NextResponse.json({
      success: true,
      data: updatedType,
      message: "Vehicle type updated successfully!",
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update vehicle type",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}

// DELETE: Delete a vehicle type
export async function DELETE(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle type ID is required" },
        { status: 400 },
      );
    }

    await deleteVehicleTypeController(Number(id));

    return NextResponse.json({
      success: true,
      message: "Vehicle type deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete vehicle type",
        error:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.message
              : error
            : undefined,
      },
      { status: 500 },
    );
  }
}
