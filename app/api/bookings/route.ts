import { NextResponse } from 'next/server'
import { createBooking, getBookings, updateBooking, deleteBooking } from '@/lib/models/booking.model'

export async function POST(request: Request) {
  try {
    const bookingData = await request.json()
    const booking = await createBooking(bookingData)
    
    return NextResponse.json({
      success: true,
      data: booking,
      message: 'Booking created successfully',
    }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to create booking' },
      { status: error.status || 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const params = Object.fromEntries(searchParams.entries())
    
    const bookings = await getBookings(params)
    
    return NextResponse.json({
      success: true,
      data: bookings,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to fetch bookings' },
      { status: error.status || 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...bookingData } = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Booking ID is required' },
        { status: 400 }
      )
    }
    
    const updatedBooking = await updateBooking(id, bookingData)
    
    return NextResponse.json({
      success: true,
      data: updatedBooking,
      message: 'Booking updated successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to update booking' },
      { status: error.status || 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Booking ID is required' },
        { status: 400 }
      )
    }
    
    await deleteBooking(id)
    
    return NextResponse.json({
      success: true,
      message: 'Booking deleted successfully',
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to delete booking' },
      { status: error.status || 500 }
    )
  }
}
