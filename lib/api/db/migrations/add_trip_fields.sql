-- Migration: Completed

-- Migration: Add trip-related fields to bookings table
-- Date: 2025-08-24 -



-- Add new columns for trip functionality
ALTER TABLE bookings
ADD COLUMN trip_type ENUM('one_way', 'round_trip', 'local') NOT NULL DEFAULT 'one_way',
ADD COLUMN return_date DATE NULL,
ADD COLUMN return_time TIME NULL,
ADD COLUMN local_hours INT NULL CHECK (local_hours >= 1 AND local_hours <= 24),
ADD COLUMN booking_date DATE NOT NULL DEFAULT (CURDATE());

-- Update existing records to have default values
UPDATE bookings
SET trip_type = 'one_way',
    booking_date = COALESCE(booking_date, CURDATE())
WHERE trip_type IS NULL OR booking_date IS NULL;

-- Add indexes for better performance
CREATE INDEX idx_bookings_trip_type ON bookings(trip_type);
CREATE INDEX idx_bookings_booking_date ON bookings(booking_date);
CREATE INDEX idx_bookings_return_date ON bookings(return_date);

-- Add comments for documentation
ALTER TABLE bookings
MODIFY COLUMN trip_type ENUM('one_way', 'round_trip', 'local') NOT NULL DEFAULT 'one_way' COMMENT 'Type of trip: one way, round trip, or local',
MODIFY COLUMN return_date DATE NULL COMMENT 'Return date for round trips',
MODIFY COLUMN return_time TIME NULL COMMENT 'Return time for round trips',
MODIFY COLUMN local_hours INT NULL COMMENT 'Hours required for local trips (1-24)',
MODIFY COLUMN booking_date DATE NOT NULL COMMENT 'Date of the booking';
