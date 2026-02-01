# Quick Start Guide

## Prerequisites
- Node.js v18 or higher
- npm or yarn

## Step-by-Step Setup

### 1. Install Dependencies

From the root directory, run:
```bash
npm run install:all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Seed the Database

```bash
cd backend
npm run seed
```

This will create:
- 6 users (1 Admin, 2 Managers, 3 Members)
- 4 restaurants (2 in India, 2 in America)
- Multiple menu items for each restaurant

### 3. Start Backend Server

```bash
cd backend
npm run start:dev
```

Backend will run on: `http://localhost:3001`

### 4. Start Frontend Server

Open a new terminal:
```bash
cd frontend
npm run dev
```

Frontend will run on: `http://localhost:3000`

### 5. Access the Application

1. Open browser: `http://localhost:3000`
2. Login with one of these credentials:

**Admin (Full Access):**
- Username: `nickfury`
- Password: `admin123`

**Manager - India:**
- Username: `captainmarvel`
- Password: `manager123`

**Manager - America:**
- Username: `captainamerica`
- Password: `manager123`

**Member - India:**
- Username: `thanos` or `thor`
- Password: `member123`

**Member - America:**
- Username: `travis`
- Password: `member123`

## Testing Features

### As Admin (nickfury):
1. ✅ View all restaurants from both countries
2. ✅ Create orders
3. ✅ Place orders (checkout & pay)
4. ✅ Cancel orders
5. ✅ Update payment method
6. ✅ View all orders from all countries

### As Manager (captainmarvel - India):
1. ✅ View only India restaurants
2. ✅ Create orders
3. ✅ Place orders (checkout & pay)
4. ✅ Cancel orders
5. ❌ Cannot update payment method
6. ✅ View orders from India users only

### As Member (thanos - India):
1. ✅ View only India restaurants
2. ✅ Create orders
3. ❌ Cannot place orders (button hidden)
4. ❌ Cannot cancel orders
5. ❌ Cannot update payment method
6. ✅ View only own orders

## Troubleshooting

### Backend won't start
- Make sure port 3001 is not in use
- Check if database file exists (will be created automatically)
- Run `npm run seed` if database is empty

### Frontend won't start
- Make sure port 3000 is not in use
- Check if backend is running on port 3001
- Clear browser cache and cookies

### Login fails
- Make sure database is seeded
- Check backend console for errors
- Verify username/password are correct

### CORS errors
- Ensure backend is running on port 3001
- Check CORS configuration in `backend/src/main.ts`

### Database issues
- Delete `food_ordering.db` file
- Run `npm run seed` again

## API Testing

Import `API_COLLECTION.json` into Postman or Insomnia to test API endpoints directly.

1. First, login via `/auth/login` to get a token
2. Set the token in the collection variable
3. Test other endpoints

## Project Structure

```
.
├── backend/              # NestJS backend
│   ├── src/
│   │   ├── auth/        # Authentication
│   │   ├── users/       # User management
│   │   ├── restaurants/ # Restaurants & menus
│   │   ├── orders/      # Order management
│   │   └── payments/    # Payment methods
│   └── package.json
├── frontend/            # Next.js frontend
│   ├── src/
│   │   ├── app/         # Pages
│   │   ├── components/  # React components
│   │   ├── context/     # State management
│   │   └── hooks/       # Custom hooks
│   └── package.json
├── README.md            # Main documentation
├── API_DOCUMENTATION.md  # API reference
├── ARCHITECTURE.md      # System design
└── API_COLLECTION.json  # Postman collection
```

## Next Steps

1. Explore different user roles and their permissions
2. Test country-based access restrictions
3. Create orders and test checkout flow
4. Review the code to understand RBAC implementation
