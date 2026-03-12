import { NextResponse } from "next/server";

import { requireAuth } from "@/lib/api/auth/requireAuth";
import { createVehicleController } from "@/lib/api/vehicle/vehicle.controller";
import {
  deleteVehicle,
  findVehicleById,
  listVehicles,
  updateVehicle,
} from "@/lib/api/vehicle/vehicle.model";
import { webVehicleSchema } from "@/lib/web/Validations/dashboard/vehicle.validations";

// GET: List vehicles with optional pagination and search
export async function GET(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const search = searchParams.get("search") || "";
    const model = searchParams.get("model") || "";
    const status = searchParams.get("status") || "";
    const isActive = searchParams.get("isActive") || "";

    const { result, totalCount } = await listVehicles({
      page,
      limit,
      search,
      model,
      status,
      isActive,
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
        message: "Failed to fetch vehicles",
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

// POST: Create a new vehicle
export async function POST(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const requestData = await request.json();

    // Validate against webVehicleSchema first
    const validatedData = webVehicleSchema.parse(requestData);

    // Pass validated data to controller
    const newVehicle = await createVehicleController(validatedData);

    return NextResponse.json(
      {
        success: true,
        data: newVehicle,
        message: "Vehicle created successfully!",
      },
      {
        status: 201,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  } catch (error: any) {
    console.error("Error creating vehicle:", error);

    // Handle validation errors from Zod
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

    // Handle other errors
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal server error",
        ...(process.env.NODE_ENV === "development" && {
          error: error.message,
          ...(error.stack && { stack: error.stack }),
        }),
      },
      {
        status: error.status || 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
}

// PUT: Update a vehicle by id
export async function PUT(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { id, ...vehicleData } = await request.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle ID is required" },
        { status: 400 },
      );
    }
    // Check if vehicle exists
    const existingVehicle = await findVehicleById(Number(id));
    if (!existingVehicle) {
      return NextResponse.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 },
      );
    }
    // Validate update data (ignore created_at, updated_at)
    const {
      created_at: _created_at,
      updated_at: _updated_at,
      ...updateData
    } = vehicleData;
    webVehicleSchema.partial().parse(updateData); // allow partial update
    const updatedVehicle = await updateVehicle(Number(id), updateData);
    return NextResponse.json({
      success: true,
      data: updatedVehicle,
      message: "Vehicle updated successfully!",
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update vehicle",
        ...(process.env.NODE_ENV === "development" && {
          error: error.message,
          stack: error.stack,
        }),
        ...(error.errors && { errors: error.errors }),
      },
      { status: error.status || 500 },
    );
  }
}

// DELETE: Delete a vehicle by id
export async function DELETE(request: Request) {
  const authResult = await requireAuth();
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Vehicle ID is required" },
        { status: 400 },
      );
    }
    // Check if vehicle exists
    const existingVehicle = await findVehicleById(Number(id));
    if (!existingVehicle) {
      return NextResponse.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 },
      );
    }
    await deleteVehicle(Number(id));
    return NextResponse.json({
      success: true,
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete vehicle",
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
