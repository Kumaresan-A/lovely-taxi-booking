import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // In a real application, you would validate the data and save it to a database
    // For now, we'll just simulate a successful booking

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      bookingId: `BK${Math.floor(Math.random() * 10000)}`,
      message: "Booking created successfully",
      data: body,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to create booking" }, { status: 500 })
  }
}

export async function GET() {
  // In a real application, you would fetch bookings from a database
  // For now, we'll return mock data

  const bookings = [
    {
      id: "BK1234",
      pickup: "123 Main St",
      destination: "JFK Airport",
      date: "2025-05-15",
      time: "08:30",
      vehicleType: "premium",
      price: 65.0,
      status: "confirmed",
    },
    {
      id: "BK1235",
      pickup: "123 Main St",
      destination: "456 Office Blvd",
      date: "2025-05-17",
      time: "09:00",
      vehicleType: "standard",
      price: 25.0,
      status: "confirmed",
    },
  ]

  return NextResponse.json({ success: true, data: bookings })
}
