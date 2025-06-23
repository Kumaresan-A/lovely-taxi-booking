import pool from '@/lib/db/connection';

export interface Booking {
  id?: number;
  customer_name: string;
  customer_phone: string;
  pickup_location: string;
  dropoff_location: string;
  booking_time: Date | string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at?: Date;
  updated_at?: Date;
}

export const createBooking = async (bookingData: Omit<Booking, 'id' | 'created_at' | 'updated_at'>) => {
  const [result] = await pool.execute(
    `INSERT INTO bookings
     (customer_name, customer_phone, pickup_location, dropoff_location, booking_time, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      bookingData.customer_name,
      bookingData.customer_phone,
      bookingData.pickup_location,
      bookingData.dropoff_location,
      bookingData.booking_time,
      bookingData.status || 'pending'
    ]
  );

  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [(result as any).insertId]);
  return (rows as Booking[])[0];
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

export const updateBooking = async (id: number, bookingData: Partial<Booking>) => {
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
  return (rows as Booking[])[0];
};

export const deleteBooking = async (id: number) => {
  await pool.execute('DELETE FROM bookings WHERE id = ?', [id]);
  return true;
};
