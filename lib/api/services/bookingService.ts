import { API_ROUTES } from '../../constants/apiRoutes.constants';
import { CustomCLogs } from '../../helpers/logs.helpers';
import { apiClient } from '../apiClient';

export interface BookingRequest {
  pickup: string;
  destination: string;
  date: string;
  time: string;
  vehicleType: string;
  price: number;
  id?: number;
  status?: string;
  [key: string]: any;
}

export interface BookingResponse {
  success: boolean;
  data: any;
  message?: string;
  [key: string]: any;
}

export const createBooking = async (bookingData: BookingRequest): Promise<BookingResponse> => {
  try {
    return await apiClient.post<BookingResponse>(API_ROUTES.bookings.create, bookingData);
  } catch (error) {
    CustomCLogs('Error creating booking:', error);
    throw error;
  }
};

export const getBookingById = async (id: string): Promise<BookingResponse> => {
  try {
    return await apiClient.get<BookingResponse>(`${API_ROUTES.bookings.byId}/${id}`);
  } catch (error) {
    CustomCLogs(`Error fetching booking ${id}:`, error);
    throw error;
  }
};

export const updateBooking = async (
  bookingData: Partial<BookingRequest>,
  id?: number
): Promise<BookingResponse> => {
  try {
    return await apiClient.put<BookingResponse>(
      `${API_ROUTES.bookings.update}/${id}`,
      bookingData
    );
  } catch (error) {
    CustomCLogs(`Error updating booking ${id}:`, error);
    throw error;
  }
};

export const deleteBooking = async (id: string): Promise<{ success: boolean; message?: string }> => {
  try {
    return await apiClient.delete(`${API_ROUTES.bookings.delete}/${id}`);
  } catch (error) {
    CustomCLogs(`Error deleting booking ${id}:`, error);
    throw error;
  }
};

export const getBookings = async (params?: Record<string, any>): Promise<{ success: boolean; data: any[] }> => {
  try {
    return await apiClient.get(API_ROUTES.bookings.list, { params });
  } catch (error) {
    CustomCLogs('Error fetching bookings:', error);
    throw error;
  }
};

// For backward compatibility
export const bookingService = {
  createBooking,
  getBookingById,
  updateBooking,
  deleteBooking,
  getBookings
};
