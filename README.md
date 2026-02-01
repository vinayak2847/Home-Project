# Food Ordering Application

A full-stack web application for food ordering with Role-Based Access Control (RBAC) and country-based access restrictions.

## Features

- **User Authentication**: JWT-based authentication system
- **Role-Based Access Control (RBAC)**: Three roles (Admin, Manager, Member) with different permissions
- **Country-Based Access Control**: Managers and Members can only access data from their country
- **Restaurant Management**: View restaurants and menu items
- **Order Management**: Create, view, place, and cancel orders
- **Payment Management**: Update payment methods (Admin only)
- **Shopping Cart**: Add items to cart and checkout

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: NestJS, TypeORM, SQLite
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: SQLite

## Project Structure

```
.
├── backend/          # NestJS backend application
│   ├── src/
│   │   ├── auth/    # Authentication module
│   │   ├── users/   # User management
│   │   ├── restaurants/  # Restaurant and menu management
│   │   ├── orders/   # Order management
│   │   └── payments/ # Payment management
│   └── package.json
├── frontend/         # Next.js frontend application
│   ├── src/
│   │   ├── app/     # Next.js app router pages
│   │   ├── components/ # React components
│   │   ├── context/ # React context providers
│   │   └── hooks/   # Custom React hooks
│   └── package.json
└── README.md
```

## User Roles and Permissions

### Admin (Nick Fury)
- Can access all features and data from all countries
- Can update payment method
- Can place and cancel orders
- Can view all restaurants and orders

### Manager (Captain Marvel - India, Captain America - America)
- Can view restaurants and menu items (country-specific)
- Can create orders
- Can place and cancel orders (country-specific)
- Cannot update payment method
- Can only access data from their assigned country

### Member (Thanos, Thor - India; Travis - America)
- Can view restaurants and menu items (country-specific)
- Can create orders
- Cannot place or cancel orders
- Cannot update payment method
- Can only access data from their assigned country

## Access Control Matrix

| Function | Admin | Manager | Member |
|----------|-------|---------|--------|
| View restaurants & menu items | ✅ | ✅ | ✅ |
| Create order (add food items) | ✅ | ✅ | ✅ |
| Place order (checkout & pay) | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Update payment method | ✅ | ❌ | ❌ |

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Seed the database with initial data:
```bash
npm run seed
```

4. Start the development server:
```bash
npm run start:dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Users

The seed script creates the following users:

| Username | Password | Role | Country |
|----------|----------|------|---------|
| nickfury | admin123 | Admin | - |
| captainmarvel | manager123 | Manager | India |
| captainamerica | manager123 | Manager | America |
| thanos | member123 | Member | India |
| thor | member123 | Member | India |
| travis | member123 | Member | America |

## API Endpoints

### Authentication
- `POST /auth/login` - Login user

### Restaurants
- `GET /restaurants` - Get all restaurants (country-filtered for non-admin)
- `GET /restaurants/:id` - Get restaurant by ID
- `GET /restaurants/:id/menu-items` - Get menu items for a restaurant
- `POST /restaurants` - Create restaurant (Admin only)
- `POST /restaurants/menu-items` - Create menu item (Admin only)

### Orders
- `GET /orders` - Get all orders (country-filtered for non-admin)
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create new order
- `PATCH /orders/:id/place` - Place order (Admin/Manager only)
- `PATCH /orders/:id/cancel` - Cancel order (Admin/Manager only)

### Payments
- `GET /payments/method` - Get payment method
- `PUT /payments/method` - Update payment method (Admin only)

## Country-Based Access Control (Bonus Feature)

The application implements relational access control where:
- **Admin** can access all data from all countries
- **Managers** can only access restaurants, menu items, and orders from their assigned country
- **Members** can only access restaurants, menu items, and their own orders from their assigned country

This is enforced at both the API level (using guards and decorators) and the service layer (using query filters).

## Running the Application

1. Start the backend server:
```bash
cd backend
npm run start:dev
```

2. In a new terminal, start the frontend server:
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

4. Login with one of the default users to test different roles

## Database

The application uses SQLite for simplicity. The database file (`food_ordering.db`) will be created automatically when you run the seed script or start the application.

## Development

### Backend Development
- The backend uses NestJS with TypeORM
- Database entities are defined in `backend/src/*/entities/`
- Guards and decorators handle authentication and authorization
- Country filtering is implemented in service layers

### Frontend Development
- The frontend uses Next.js 14 with App Router
- React Context is used for state management (Auth, Cart)
- API calls are made using Axios with interceptors for JWT tokens
- Role-based UI restrictions are implemented in components

## Testing Different Roles

1. **Admin (nickfury)**: Can see all restaurants from both countries, can update payment method, can place/cancel any order
2. **Manager-India (captainmarvel)**: Can only see India restaurants, can place/cancel orders from India users
3. **Member-India (thanos/thor)**: Can only see India restaurants, can create orders but cannot place/cancel them
4. **Manager-America (captainamerica)**: Can only see America restaurants, can place/cancel orders from America users
5. **Member-America (travis)**: Can only see America restaurants, can create orders but cannot place/cancel them

## Notes

- JWT tokens are stored in cookies (expires in 24 hours)
- Cart data is stored in localStorage
- The application uses SQLite for development; for production, consider using PostgreSQL or MySQL
- Change the JWT secret in production
- CORS is enabled for `http://localhost:3000` only

## License

ISC
