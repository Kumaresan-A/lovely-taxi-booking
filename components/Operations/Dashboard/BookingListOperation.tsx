"use client";

import { useEffect, useState } from 'react';
import { getBookings } from '@/lib/web/services/bookingService';

const useBookingList = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const response = await getBookings();
      if (response.data.success) {
        setBookings(response.data.data);
      } else {
        setError('Failed to load bookings');
      }
    } catch (err) {
      setError('An error occurred while fetching bookings');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const refreshBookings = () => {
    setIsLoading(true);
    fetchBookings();
  };

  return {
    bookings,
    isLoading,
    error,
    refreshBookings,
  };
};

export default useBookingList;
