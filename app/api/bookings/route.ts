/* eslint-disable no-undef */
import { createBooking, deleteBooking, getBookings, updateBooking } from '@/lib/models/booking.model';
import { NextResponse } from 'next/server';

// Type for error response
interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
  stack?: string;
}

// Type guard for error objects
const isErrorWithMessage = (error: unknown): error is { message: string; stack?: string } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message: unknown }).message === 'string'
  );
};

export async function POST(request: Request) {
  try {
    // Parse request body
    const requestData = await request.json();
    if (process.env.NODE_ENV === 'development') {
      console.log('Received booking request:', requestData);
    }

    // Validate required fields based on Booking type
    const requiredFields = [
      'pickup_location',
      'pickup_address',
      'dropoff_location',
      'dropoff_address',
      'booking_time',
      'status'
    ];
    const missingFields = requiredFields.filter(field => !requestData[field]);

    // Additional type checks for location objects
    if (requestData.pickup_location && (typeof requestData.pickup_location.lat !== 'number' || typeof requestData.pickup_location.lng !== 'number')) {
      missingFields.push('pickup_location (lat/lng)');
    }
    if (requestData.dropoff_location && (typeof requestData.dropoff_location.lat !== 'number' || typeof requestData.dropoff_location.lng !== 'number')) {
      missingFields.push('dropoff_location (lat/lng)');
    }

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `Missing or invalid required fields: ${missingFields.join(', ')}`
        },
        { status: 400 }
      );
    }

    console.log('requestData', requestData)

    // Parse and validate the date and time
    let bookingTime: Date;
    try {
      bookingTime = new Date(requestData.booking_time);
      const [hours, minutes] = requestData.booking_time.split(':');
      bookingTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

      console.log('bookingTime condition', bookingTime < new Date(), 'bookingTime', bookingTime)
      // Validate the date is in the future
      if (bookingTime < new Date()) {
        return NextResponse.json(
          { success: false, message: 'Booking time must be in the future' },
          { status: 400 }
        );
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Invalid date or time format';
      console.log('errorMessage', errorMessage)
      return NextResponse.json(
        { success: false, message: errorMessage },
        { status: 400 }
      );
    }

    // Prepare booking data for database
    const bookingData = {
      customer_name: 'Guest',
      customer_phone: '0000000000',
      pickup_location: requestData.pickup_location,
      pickup_address: requestData.pickup_address || 'Not provided',
      dropoff_location: requestData.dropoff_location,
      dropoff_address: requestData.dropoff_address || 'Not provided',
      booking_time: requestData.booking_time || new Date().toISOString(),
      status: 'pending' as const,
      vehicle_type: requestData.vehicleType || 'standard',
      fare_amount: requestData.price ? parseFloat(requestData.price) : 0,
      price: requestData.price ? parseFloat(requestData.price) : 0,
      distance: 0, // Default distance, can be calculated if needed
      notes: requestData.notes || ''
    };

    // Create the booking in the database
    const newBooking = await createBooking(bookingData);
    if (process.env.NODE_ENV === 'development') {
      console.log('Booking created successfully:', newBooking);
    }

    return NextResponse.json({
      success: true,
      data: newBooking,
      message: 'Booking created successfully!'
    }, { status: 201 });
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      success: false,
      message: 'Failed to create booking',
    };

    if (isErrorWithMessage(error)) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Error creating booking:', error);
        errorResponse.error = error.message;
        errorResponse.stack = error.stack;
      }
    }

    return NextResponse.json(errorResponse, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const params = Object.fromEntries(searchParams.entries());

    console.log('params', params);
    const bookings = await getBookings(params);

    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to fetch bookings' },
      { status: error.status || 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...updateData } = await request.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Booking ID is required' },
        { status: 400 }
      );
    }

    const updatedBooking = await updateBooking(Number(id), updateData);
    return NextResponse.json({ success: true, data: updatedBooking });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to update booking' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Booking ID is required' },
        { status: 400 }
      );
    }

    await deleteBooking(Number(id));
    return NextResponse.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to delete booking' },
      { status: 500 }
    );
  }
}
