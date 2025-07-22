"use client";

import BookingsComponent from '@/components/Dashboard/Bookings';
import useBookingList from '@/components/Operations/Dashboard/BookingListOperation';
import { IBookingListTypes } from '@/src/types/web/bookingPage.types';

const BookingsPage = () => {
  const { bookings, isLoading, error, refreshBookings } = useBookingList();

  return (
    <BookingsComponent
      bookings={bookings as IBookingListTypes[]}
      isLoading={isLoading}
      error={error}
      onRefresh={refreshBookings}
    />
  );
};

export default BookingsPage;
