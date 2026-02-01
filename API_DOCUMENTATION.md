# API Documentation

## Base URL
```
http://localhost:3001
```

## Authentication

All endpoints (except `/auth/login`) require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### POST /auth/login
Login and receive JWT token.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "access_token": "string",
  "user": {
    "id": 1,
    "username": "string",
    "name": "string",
    "role": "admin" | "manager" | "member",
    "country": "India" | "America" | null
  }
}
```

---

## Restaurant Endpoints

### GET /restaurants
Get all restaurants. Returns country-filtered results for non-admin users.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": 1,
    "name": "string",
    "description": "string",
    "country": "India" | "America",
    "imageUrl": "string",
    "menuItems": [
      {
        "id": 1,
        "name": "string",
        "description": "string",
        "price": 10.99,
        "imageUrl": "string",
        "restaurantId": 1
      }
    ]
  }
]
```

### GET /restaurants/:id
Get restaurant by ID with menu items.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "name": "string",
  "description": "string",
  "country": "India" | "America",
  "imageUrl": "string",
  "menuItems": [...]
}
```

### GET /restaurants/:id/menu-items
Get menu items for a specific restaurant.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": 1,
    "name": "string",
    "description": "string",
    "price": 10.99,
    "imageUrl": "string",
    "restaurantId": 1
  }
]
```

### POST /restaurants
Create a new restaurant. **Admin only.**

**Headers:**
- `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "string",
  "description": "string",
  "country": "India" | "America",
  "imageUrl": "string"
}
```

### POST /restaurants/menu-items
Create a new menu item. **Admin only.**

**Headers:**
- `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "string",
  "description": "string",
  "price": 10.99,
  "imageUrl": "string",
  "restaurantId": 1
}
```

---

## Order Endpoints

### GET /orders
Get all orders. Returns country-filtered results for non-admin users. Members only see their own orders.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": 1,
    "userId": 1,
    "totalAmount": 25.99,
    "status": "pending" | "placed" | "cancelled",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "orderItems": [
      {
        "id": 1,
        "orderId": 1,
        "menuItemId": 1,
        "quantity": 2,
        "price": 10.99,
        "menuItem": {...}
      }
    ]
  }
]
```

### GET /orders/:id
Get order by ID. Access is restricted based on role and country.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "totalAmount": 25.99,
  "status": "pending" | "placed" | "cancelled",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "orderItems": [...],
  "user": {
    "id": 1,
    "username": "string",
    "name": "string",
    "country": "India" | "America"
  }
}
```

### POST /orders
Create a new order. All authenticated users can create orders.

**Headers:**
- `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "items": [
    {
      "menuItemId": 1,
      "quantity": 2
    }
  ]
}
```

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "totalAmount": 25.99,
  "status": "pending",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "orderItems": [...]
}
```

### PATCH /orders/:id/place
Place an order (checkout & pay). **Admin and Manager only.**

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "totalAmount": 25.99,
  "status": "placed",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "orderItems": [...]
}
```

### PATCH /orders/:id/cancel
Cancel a placed order. **Admin and Manager only.**

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "totalAmount": 25.99,
  "status": "cancelled",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "orderItems": [...]
}
```

---

## Payment Endpoints

### GET /payments/method
Get current user's payment method.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "cardNumber": "1234567890123456",
  "cardHolderName": "John Doe",
  "expiryDate": "12/25",
  "cvv": "123"
}
```

### PUT /payments/method
Update payment method. **Admin only.**

**Headers:**
- `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "cardNumber": "1234567890123456",
  "cardHolderName": "John Doe",
  "expiryDate": "12/25",
  "cvv": "123"
}
```

**Validation:**
- `cardNumber`: Must be exactly 16 digits
- `expiryDate`: Must be in MM/YY format
- `cvv`: Must be exactly 3 digits

**Response:**
```json
{
  "id": 1,
  "userId": 1,
  "cardNumber": "1234567890123456",
  "cardHolderName": "John Doe",
  "expiryDate": "12/25",
  "cvv": "123"
}
```

---

## Error Responses

All endpoints may return the following error responses:

**401 Unauthorized:**
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

**403 Forbidden:**
```json
{
  "statusCode": 403,
  "message": "Access denied: ..."
}
```

**404 Not Found:**
```json
{
  "statusCode": 404,
  "message": "Resource not found"
}
```

**400 Bad Request:**
```json
{
  "statusCode": 400,
  "message": ["validation error messages"]
}
```

---

## Country-Based Access Control

The following endpoints apply country-based filtering for non-admin users:

- `GET /restaurants` - Only returns restaurants from user's country
- `GET /restaurants/:id` - Returns 403 if restaurant is from different country
- `GET /orders` - Only returns orders from users in the same country (for Managers) or own orders (for Members)
- `GET /orders/:id` - Returns 403 if order is from different country or not owned by user

Admin users can access all data regardless of country.
