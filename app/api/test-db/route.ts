import { NextResponse } from "next/server";

import { pool } from "@/lib/api/db/connection";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT 1 as test");
    return NextResponse.json({ success: true, data: rows });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: "Database connection failed",
        message: error.message,
        ...(process.env.NODE_ENV === "development" && { details: error }),
      },
      { status: 500 }
    );
  }
}
