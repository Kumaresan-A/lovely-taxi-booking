import { NextResponse } from "next/server";

import { requireAuth } from "@/lib/api/auth/requireAuth";
import {
  deleteBookingFromApi,
  getBookingByIdFromApi,
  updateBookingFromApi,
} from "@/lib/api/booking/booking.controller";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid booking id" },
      { status: 400 },
    );
  }

  try {
    const booking = await getBookingByIdFromApi(id);
    if (!booking) {
      return NextResponse.json(
        { success: false, message: "The requested resource was not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: booking });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to fetch booking",
      },
      { status: error?.status || 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid booking id" },
      { status: 400 },
    );
  }

  try {
    const updateData = await request.json();
    const updated = await updateBookingFromApi(id, updateData);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "The requested resource was not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to update booking",
      },
      { status: error?.status || 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  const authResult = await requireAuth(request as any);
  if (authResult instanceof NextResponse) return authResult;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid booking id" },
      { status: 400 },
    );
  }

  try {
    const deleted = await deleteBookingFromApi(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "The requested resource was not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, message: "Booking deleted" });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to delete booking",
      },
      { status: error?.status || 500 },
    );
  }
}
