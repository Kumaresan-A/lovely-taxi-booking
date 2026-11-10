import { NextResponse } from "next/server";

import { requireAuth } from "@/lib/api/auth/requireAuth";
import {
  createBookingFromApi,
  deleteBookingFromApi,
  getBookingsFromApi,
  updateBookingFromApi,
} from "@/lib/api/booking/booking.controller";

// Type for error response
interface IErrorResponse {
  success: boolean;
  message: string;
  error?: string;
  stack?: string;
}

// Type guard for error objects
const isErrorWithMessage = (
  error: unknown,
): error is { message: string; stack?: string } => {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message: unknown }).message === "string"
  );
};

export async function POST(request: Request) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  try {
    const requestData = await request.json();
    const newBooking = await createBookingFromApi(requestData);
    return NextResponse.json(
      {
        success: true,
        data: newBooking,
        message: "Booking created successfully!",
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    const errorResponse: IErrorResponse = {
      success: false,
      message: "Failed to create booking",
    };
    if (isErrorWithMessage(error)) {
      if (process.env.NODE_ENV === "development") {
        errorResponse.error = error.message;
        errorResponse.stack = error.stack;
      }
      // Use status if provided by controller error
      const status = (error as any).status || 500;
      return NextResponse.json(errorResponse, { status });
    }
    return NextResponse.json(errorResponse, { status: 500 });
  }
}

export async function GET(request: Request) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  try {
    const bookings = await getBookingsFromApi();
    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error: any) {
    const status = (error as any).status || 500;
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch bookings" },
      { status },
    );
  }
}

export async function PUT(request: Request) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { id, ...updateData } = await request.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Booking ID is required" },
        { status: 400 },
      );
    }
    const updatedBooking = await updateBookingFromApi(Number(id), updateData);
    return NextResponse.json({ success: true, data: updatedBooking });
  } catch (error: any) {
    const status = (error as any).status || 500;
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update booking" },
      { status },
    );
  }
}

export async function DELETE(request: Request) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Booking ID is required" },
        { status: 400 },
      );
    }
    await deleteBookingFromApi(Number(id));
    return NextResponse.json({
      success: true,
      message: "Booking deleted successfully",
    });
  } catch (error: any) {
    const status = (error as any).status || 500;
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete booking" },
      { status },
    );
  }
}
