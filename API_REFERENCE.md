# API Reference

Available API routes under `app/api` (Next.js App Router).

## Auth

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET`, `POST` | `/api/auth/[...nextauth]` | — | NextAuth credentials session (login via JWT cookies) |
| `POST` | `/api/auth/login` | Public | Email/password login |
| `POST` | `/api/auth/register` | Public | Create account |
| `POST` | `/api/auth/forgot-password` | Public | Start password reset (`email`) |
| `PUT` | `/api/auth/update-password` | Public* | Update password (body via controller) |
| `POST` | `/api/auth/otp/create` | Public | Create/send OTP |
| `POST` | `/api/auth/otp/verify` | Public | Verify OTP |
| `GET` | `/api/auth/me` | Bearer **or** NextAuth session | Current user profile |

\*Password update typically needs a token/OTP from the forgot-password flow (handled in the controller).

---

## Dashboard — Bookings

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/dashboard/bookings` | Required | List all bookings |
| `POST` | `/api/dashboard/bookings` | Required | Create booking |
| `PUT` | `/api/dashboard/bookings` | Required | Update booking (`id` in body) |
| `DELETE` | `/api/dashboard/bookings?id=` | Required | Delete booking by query `id` |
| `GET` | `/api/dashboard/bookings/[id]` | Required | Get one booking |
| `PUT` | `/api/dashboard/bookings/[id]` | Required | Update one booking |
| `DELETE` | `/api/dashboard/bookings/[id]` | Required | Delete one booking |

---

## Dashboard — Users

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/dashboard/user` | Required | List users (query: `page`, `limit`, `search`, `role`, `status`, `trip_status`, `isActive`) |
| `POST` | `/api/dashboard/user` | Required | Create user |
| `PUT` | `/api/dashboard/user` | Required | Update user (`id` in body) |
| `DELETE` | `/api/dashboard/user?id=` | Required | Delete user |

---

## Dashboard — Vehicles

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/dashboard/vehicle-list` | Required | List vehicles (`page`, `limit`, `search`, `model`, `status`, `isActive`) |
| `POST` | `/api/dashboard/vehicle-list` | Required | Create vehicle |
| `PUT` | `/api/dashboard/vehicle-list` | Required | Update vehicle (`id` in body) |
| `DELETE` | `/api/dashboard/vehicle-list?id=` | Required | Delete vehicle |

---

## Dashboard — Vehicle Types

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/dashboard/vehicle-types` | Public | List types (`page`, `limit`, `search`, `is_active`) |
| `POST` | `/api/dashboard/vehicle-types` | Required | Create type |
| `PUT` | `/api/dashboard/vehicle-types` | Required | Update type (`id` in body) |
| `DELETE` | `/api/dashboard/vehicle-types?id=` | Required | Delete type |

---

## Utility

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| `GET` | `/api/test-db` | Public | DB connectivity check (`SELECT 1`) |

---

## Notes

- Dashboard routes (except vehicle-types `GET`) use `requireAuth`.
- Booking update/delete exists both as collection (`id` in body/query) and as `/[id]` path params.
- Total: **14 route files**, covering auth, bookings, users, vehicles, vehicle types, and a DB health check.
