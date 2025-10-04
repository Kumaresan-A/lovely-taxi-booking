# Database Setup for OTP System

## MySQL Setup

### 1. Database Configuration
Create a `.env.local` file in your project root with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=taxi_booking
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=1d
```

### 2. Create Database Tables

Run these SQL commands in your MySQL database:

```sql
USE taxi_booking;

CREATE TABLE IF NOT EXISTS otp_records (
  phone VARCHAR(20) PRIMARY KEY,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX idx_expires_at (expires_at)
);

CREATE TABLE IF NOT EXISTS rate_limit_records (
  phone VARCHAR(20) PRIMARY KEY,
  request_count INT NOT NULL DEFAULT 0,
  reset_time TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX idx_reset_time (reset_time)
);
```

### 3. Test Database Connection
The application will automatically test the database connection on startup.

## Integration with Existing Database Structure

The OTP system now uses your existing database connection at `lib/api/db/connection.ts` and follows the same patterns as your other tables in `lib/api/db/tables/`.

### File Structure:
- `lib/api/db/tables/otp.table.ts` - OTP table definitions
- `lib/database/otpService.ts` - OTP service functions
- `app/api/auth/otp/create/route.ts` - Updated to use database
- `app/api/auth/otp/verify/route.ts` - Updated to use database

## Redis Alternative (For Future Scaling)

If you want to use Redis for better performance when your application scales:

### Installation
```bash
npm install redis ioredis
```

### Configuration
Add to your `.env.local`:
```env
REDIS_URL=redis://localhost:6379
```

### Benefits of Redis:
- **Performance**: In-memory storage, faster than MySQL for temporary data
- **Automatic Expiration**: Native TTL support for OTP cleanup
- **Scalability**: Better for high-traffic scenarios
- **Persistence**: Can be configured with AOF/RDB for durability

### Redis Commands:
```bash
# Set OTP with expiration
SETEX otp:${phone} 300 ${code}  # 300 seconds TTL

# Get OTP
GET otp:${phone}

# Delete OTP
DEL otp:${phone}

# Rate limiting (increment with expiration)
INCR rate_limit:${phone}
EXPIRE rate_limit:${phone} 600  # 10 minutes
```

## Current Implementation

The current implementation uses **MySQL** because:
1. ✅ You already have MySQL set up with existing connection
2. ✅ Zero additional infrastructure cost
3. ✅ Good enough performance for most use cases
4. ✅ ACID compliance for data consistency

When your application scales significantly, consider migrating to Redis for better performance.
