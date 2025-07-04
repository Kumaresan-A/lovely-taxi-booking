
import type { IBooking } from '../../../src/types/api/bookingApi.types';
import pool from '../db/connection';

export const createBooking = async (bookingData: Omit<IBooking, 'id' | 'created_at' | 'updated_at'>) => {
  if (!bookingData.pickup_location || !bookingData.dropoff_location) {
    throw new Error('pickup_location and dropoff_location are required and must be objects with lat/lng');
  }

  // Prepare the data with defaults
  const now = new Date().toISOString();
  const preparedData = {
    pickup_address: bookingData.pickup_address || 'Not provided',
    dropoff_address: bookingData.dropoff_address || 'Not provided',
    booking_time: bookingData.booking_time || now,
    status: bookingData.status || 'pending',
    fare_amount: bookingData.fare_amount || bookingData.price || 0,
    distance: bookingData.distance || 0,
    notes: bookingData.notes || null,
    customer_name: bookingData.customer_name || 'Guest',
    customer_phone: bookingData.customer_phone || '0000000000',
    vehicle_type: bookingData.vehicle_type || 'standard'
  };

  const [result] = await pool.execute(
    `INSERT INTO bookings (
      pickup_location, pickup_address, dropoff_location, dropoff_address,
      booking_time, status, fare_amount, distance, notes
    ) VALUES (ST_GeomFromText(?), ?, ST_GeomFromText(?), ?, ?, ?, ?, ?, ?)`,
    [
        `POINT(${bookingData.pickup_location.lat} ${bookingData.pickup_location.lng})`,
        preparedData.pickup_address,
        `POINT(${bookingData.dropoff_location.lat} ${bookingData.dropoff_location.lng})`,
        preparedData.dropoff_address,
        preparedData.booking_time,
        preparedData.status,
        preparedData.fare_amount,
        preparedData.distance,
        preparedData.notes
      ]
    );

    const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [(result as any).insertId]);
    return (rows as IBooking[])[0];
};

export const getBookings = async (params: Record<string, any> = {}) => {
  let query = 'SELECT * FROM bookings WHERE 1=1';
  const queryParams: any[] = [];

  if (params.status) {
    query += ' AND status = ?';
    queryParams.push(params.status);
  }

  if (params.customer_phone) {
    query += ' AND customer_phone = ?';
    queryParams.push(params.customer_phone);
  }

  query += ' ORDER BY booking_time DESC';

  const [rows] = await pool.query(query, queryParams);
  return rows;
};

export const updateBooking = async (id: number, bookingData: Partial<IBooking>) => {
  const fieldsToUpdate = [];
  const values = [];

  for (const [key, value] of Object.entries(bookingData)) {
    if (value !== undefined) {
      fieldsToUpdate.push(`${key} = ?`);
      values.push(value);
    }
  }

  if (fieldsToUpdate.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(id);

  await pool.execute(
    `UPDATE bookings SET ${fieldsToUpdate.join(', ')} WHERE id = ?`,
    values
  );

  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
  return (rows as IBooking[])[0];
};

export const deleteBooking = async (id: number) => {
  await pool.execute('DELETE FROM bookings WHERE id = ?', [id]);
  return true;
};
