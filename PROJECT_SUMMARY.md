# Project Summary

## Overview
This is a full-stack food ordering web application built with Next.js (frontend) and NestJS (backend), implementing Role-Based Access Control (RBAC) and country-based access restrictions.

## Key Features Implemented

### ✅ Core Requirements (12 points)
1. **View Restaurants & Menu Items** - All roles can view restaurants and menu items
2. **Create Orders** - All roles can create orders and add food items to cart
3. **Place Orders (Checkout & Pay)** - Admin and Manager only
4. **Cancel Orders** - Admin and Manager only
5. **Update Payment Method** - Admin only

### ✅ RBAC Implementation (8 points)
- Three roles: Admin, Manager, Member
- Role-based guards and decorators
- Permission matrix enforced at API and UI level
- JWT-based authentication

### ✅ Country-Based Access Control - Bonus (10 points)
- Managers and Members can only access data from their assigned country
- Admin has access to all countries
- Implemented at both guard and service layer
- Relational filtering for restaurants, orders, and menu items

## Technical Implementation

### Backend (NestJS)
- **Authentication**: JWT with Passport.js
- **Authorization**: Multi-layer guards (JWT → Roles → Country)
- **Database**: SQLite with TypeORM
- **Validation**: class-validator DTOs
- **Architecture**: Modular structure with clear separation of concerns

### Frontend (Next.js)
- **Framework**: Next.js 14 with App Router
- **State Management**: React Context (Auth, Cart)
- **API Client**: Axios with interceptors
- **UI**: Modern, responsive design
- **Role-based UI**: Conditional rendering based on user role

## Access Control Matrix

| Function | Admin | Manager | Member |
|----------|-------|---------|--------|
| View restaurants & menu items | ✅ All | ✅ Country | ✅ Country |
| Create order (add food items) | ✅ | ✅ | ✅ |
| Place order (checkout & pay) | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Update payment method | ✅ | ❌ | ❌ |

## File Structure

```
.
├── backend/
│   ├── src/
│   │   ├── auth/          # Authentication & guards
│   │   ├── users/         # User management
│   │   ├── restaurants/   # Restaurant & menu
│   │   ├── orders/        # Order management
│   │   ├── payments/      # Payment methods
│   │   ├── app.module.ts  # Main module
│   │   ├── main.ts        # Entry point
│   │   └── seed.ts        # Database seeding
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js pages
│   │   ├── components/    # React components
│   │   ├── context/       # Auth context
│   │   ├── hooks/         # Cart hook
│   │   └── lib/           # API client
│   └── package.json
├── README.md              # Main documentation
├── QUICK_START.md         # Setup guide
├── API_DOCUMENTATION.md   # API reference
├── ARCHITECTURE.md        # System design
├── API_COLLECTION.json    # Postman collection
└── PROJECT_SUMMARY.md     # This file
```

## Default Users

| Username | Password | Role | Country | Access |
|----------|----------|------|---------|--------|
| nickfury | admin123 | Admin | - | All countries |
| captainmarvel | manager123 | Manager | India | India only |
| captainamerica | manager123 | Manager | America | America only |
| thanos | member123 | Member | India | India only |
| thor | member123 | Member | India | India only |
| travis | member123 | Member | America | America only |

## How to Run

1. **Install dependencies**: `npm run install:all`
2. **Seed database**: `cd backend && npm run seed`
3. **Start backend**: `cd backend && npm run start:dev`
4. **Start frontend**: `cd frontend && npm run dev`
5. **Access app**: `http://localhost:3000`

## Testing Checklist

### Admin (nickfury)
- [ ] Can see restaurants from both India and America
- [ ] Can create, place, and cancel orders
- [ ] Can update payment method
- [ ] Can view all orders from all countries

### Manager-India (captainmarvel)
- [ ] Can only see India restaurants
- [ ] Cannot see America restaurants
- [ ] Can create, place, and cancel orders
- [ ] Cannot update payment method
- [ ] Can only see orders from India users

### Member-India (thanos)
- [ ] Can only see India restaurants
- [ ] Can create orders
- [ ] Cannot place orders (button hidden)
- [ ] Cannot cancel orders
- [ ] Cannot update payment method
- [ ] Can only see own orders

## Security Features

1. **Password Hashing**: bcrypt with salt
2. **JWT Tokens**: Signed tokens with expiration
3. **Input Validation**: DTO validation
4. **SQL Injection Prevention**: TypeORM parameterized queries
5. **CORS Protection**: Restricted to frontend origin
6. **Authorization**: Multi-layer guards

## Bonus Feature: Country-Based Access

The country-based access control is implemented through:

1. **Decorator**: `@CountryFilter()` marks endpoints
2. **Guard**: `CountryGuard` validates access
3. **Service Layer**: Query builders filter by country
4. **Frontend**: UI shows only accessible data

This ensures that:
- Managers can only manage orders from their country
- Members can only see restaurants from their country
- Admin has unrestricted access

## Deliverables

✅ Full-stack application (Next.js + NestJS)
✅ RBAC implementation
✅ Country-based access control (bonus)
✅ README with setup instructions
✅ API documentation
✅ Architecture document
✅ API collection (Postman format)
✅ Seed data script
✅ All required features implemented

## Notes

- Database uses SQLite for simplicity (can be migrated to PostgreSQL/MySQL)
- JWT secret should be changed in production
- CORS is configured for localhost:3000
- Cart data persists in localStorage
- All images use placeholder URLs (can be replaced with actual images)
