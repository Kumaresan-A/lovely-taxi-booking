import { NextResponse } from "next/server";

import type { CreateOtpRequest } from "@/lib/api/otp/otp.controller";
import { createOtp } from "@/lib/api/otp/otp.controller";

export async function POST(request: Request) {
  try {
    const body: CreateOtpRequest = await request.json();

    const result = await createOtp(body);

    if (result.success) {
      return NextResponse.json(result);
    } else {
      return NextResponse.json(result, { status: 400 });
    }
  } catch (error: any) {
    const status = error.status || 500;
    return NextResponse.json(
      { success: false, message: error.message },
      { status }
    );
  }
}

export const dynamic = "force-dynamic";
