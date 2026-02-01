# Architecture & Design Document

## System Architecture

The application follows a **client-server architecture** with a clear separation between frontend and backend.

```
┌─────────────────┐         HTTP/REST         ┌─────────────────┐
│                 │ ◄────────────────────────► │                 │
│   Next.js       │         JWT Tokens          │   NestJS        │
│   Frontend      │                             │   Backend       │
│                 │                             │                 │
│  - React        │                             │  - REST API     │
│  - TypeScript   │                             │  - TypeORM      │
│  - Context API  │                             │  - SQLite       │
└─────────────────┘                             └─────────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────────┐
                                                │   SQLite DB     │
                                                │                 │
                                                │  - Users        │
                                                │  - Restaurants  │
                                                │  - Orders       │
                                                │  - Payments     │
                                                └─────────────────┘
```

## Backend Architecture

### Module Structure

The backend is organized into modules following NestJS best practices:

```
backend/src/
├── auth/              # Authentication & Authorization
│   ├── guards/        # JWT, Roles, Country guards
│   ├── decorators/    # @Roles, @CountryFilter decorators
│   ├── strategies/    # JWT strategy
│   └── dto/           # Login DTO
├── users/             # User management
│   └── entities/      # User entity
├── restaurants/       # Restaurant & Menu management
│   ├── entities/      # Restaurant, MenuItem entities
│   └── dto/           # Create DTOs
├── orders/            # Order management
│   ├── entities/      # Order, OrderItem entities
│   └── dto/           # Create order DTO
└── payments/          # Payment management
    ├── entities/      # PaymentMethod entity
    └── dto/           # Update payment DTO
```

### Authentication Flow

```
1. User submits login credentials
   ↓
2. AuthService validates credentials
   ↓
3. JWT token generated with user info (role, country)
   ↓
4. Token sent to client and stored in cookie
   ↓
5. Client includes token in Authorization header for subsequent requests
   ↓
6. JwtAuthGuard validates token
   ↓
7. RolesGuard checks role permissions
   ↓
8. CountryGuard enforces country-based access (if applicable)
```

### Authorization Layers

1. **JWT Authentication Guard**: Validates token and extracts user info
2. **Roles Guard**: Checks if user has required role
3. **Country Guard**: Enforces country-based access restrictions
4. **Service Layer Filtering**: Additional filtering in service methods

### Database Schema

```
User
├── id (PK)
├── username (unique)
├── password (hashed)
├── name
├── role (enum: admin, manager, member)
└── country (enum: India, America, null)

Restaurant
├── id (PK)
├── name
├── description
├── country (enum: India, America)
└── imageUrl

MenuItem
├── id (PK)
├── name
├── description
├── price
├── imageUrl
└── restaurantId (FK → Restaurant)

Order
├── id (PK)
├── userId (FK → User)
├── totalAmount
├── status (enum: pending, placed, cancelled)
└── createdAt

OrderItem
├── id (PK)
├── orderId (FK → Order)
├── menuItemId (FK → MenuItem)
├── quantity
└── price

PaymentMethod
├── id (PK)
├── userId (FK → User, unique)
├── cardNumber
├── cardHolderName
├── expiryDate
└── cvv
```

## Frontend Architecture

### Component Structure

```
frontend/src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Login page
│   ├── restaurants/       # Restaurant listing
│   ├── restaurants/[id]/  # Menu view
│   ├── cart/              # Shopping cart
│   ├── orders/            # Order listing
│   ├── orders/[id]/       # Order details
│   └── payments/          # Payment method (Admin)
├── components/            # Reusable components
│   └── Login.tsx
├── context/               # React Context providers
│   └── AuthContext.tsx
├── hooks/                 # Custom hooks
│   └── useCart.tsx
├── lib/                   # Utilities
│   └── api.ts            # Axios instance with interceptors
└── types/                # TypeScript types
    └── index.ts
```

### State Management

- **AuthContext**: Manages user authentication state
- **CartProvider**: Manages shopping cart state (localStorage)
- **API Layer**: Centralized Axios instance with JWT token injection

### Data Flow

```
User Action
   ↓
Component Event Handler
   ↓
API Call (with JWT token)
   ↓
Backend API Endpoint
   ↓
Guard Validation (JWT → Roles → Country)
   ↓
Service Layer (Business Logic + Filtering)
   ↓
Database Query
   ↓
Response to Frontend
   ↓
State Update (Context/State)
   ↓
UI Re-render
```

## Access Control Implementation

### Role-Based Access Control (RBAC)

**Implementation:**
- Decorator-based: `@Roles(UserRole.ADMIN, UserRole.MANAGER)`
- Guard: `RolesGuard` checks user role against required roles
- Applied at controller method level

**Permission Matrix:**
| Feature | Admin | Manager | Member |
|---------|-------|---------|--------|
| View restaurants | ✅ | ✅ | ✅ |
| Create order | ✅ | ✅ | ✅ |
| Place order | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Update payment | ✅ | ❌ | ❌ |

### Country-Based Access Control (Bonus)

**Implementation:**
1. **Decorator**: `@CountryFilter()` marks endpoints requiring country filtering
2. **Guard**: `CountryGuard` allows request but marks for filtering
3. **Service Layer**: Query builders filter by country for non-admin users

**Rules:**
- **Admin**: No country restriction, can access all data
- **Manager**: Can only access restaurants/orders from their country
- **Member**: Can only access restaurants from their country and their own orders

**Example Query Filtering:**
```typescript
if (userRole !== 'admin' && userCountry) {
  query = query.where('restaurant.country = :country', { country: userCountry });
}
```

## Security Considerations

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Tokens**: Signed tokens with expiration (24 hours)
3. **Input Validation**: class-validator DTOs
4. **SQL Injection Prevention**: TypeORM parameterized queries
5. **CORS**: Restricted to frontend origin only
6. **Authorization**: Multi-layer guards (JWT → Roles → Country)

## Scalability Considerations

1. **Database**: Currently SQLite; can be migrated to PostgreSQL/MySQL
2. **Caching**: Can add Redis for session/token caching
3. **File Storage**: Restaurant/menu images currently use URLs; can integrate S3
4. **API Rate Limiting**: Can add rate limiting middleware
5. **Microservices**: Can split into separate services (auth, orders, payments)

## Deployment Considerations

1. **Environment Variables**: Move secrets to environment variables
2. **Database Migration**: Use TypeORM migrations instead of synchronize
3. **Production Build**: Build and serve optimized production builds
4. **HTTPS**: Use HTTPS in production
5. **Error Logging**: Integrate error logging service (Sentry, etc.)
6. **Monitoring**: Add health check endpoints

## Testing Strategy

1. **Unit Tests**: Test services and guards in isolation
2. **Integration Tests**: Test API endpoints with test database
3. **E2E Tests**: Test complete user flows
4. **Role Testing**: Test each role's access permissions

## Future Enhancements

1. **Real-time Updates**: WebSocket for order status updates
2. **Email Notifications**: Send order confirmations via email
3. **Order History**: Enhanced order history with filters
4. **Reviews & Ratings**: Allow users to rate restaurants
5. **Search & Filters**: Search restaurants and filter by cuisine
6. **Multi-language Support**: i18n for internationalization
