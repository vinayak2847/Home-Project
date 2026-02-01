# Setup Verification Checklist

Use this checklist to verify your setup is working correctly.

## Initial Setup

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Frontend dependencies installed (`cd frontend && npm install`)
- [ ] Database seeded (`cd backend && npm run seed`)

## Backend Verification

- [ ] Backend starts without errors (`cd backend && npm run start:dev`)
- [ ] Backend accessible at `http://localhost:3001`
- [ ] Database file `food_ordering.db` created in backend directory
- [ ] No TypeScript compilation errors
- [ ] Console shows: "Backend server running on http://localhost:3001"

## Frontend Verification

- [ ] Frontend starts without errors (`cd frontend && npm run dev`)
- [ ] Frontend accessible at `http://localhost:3000`
- [ ] Login page displays correctly
- [ ] No console errors in browser
- [ ] No TypeScript compilation errors

## Authentication Testing

- [ ] Can login as `nickfury` / `admin123`
- [ ] Can login as `captainmarvel` / `manager123`
- [ ] Can login as `thanos` / `member123`
- [ ] Invalid credentials show error message
- [ ] JWT token stored in cookies after login
- [ ] Logout clears cookies and redirects to login

## Admin (nickfury) Testing

- [ ] Can see restaurants from both India and America
- [ ] Can view menu items from all restaurants
- [ ] Can add items to cart
- [ ] Can create order
- [ ] Can place order (checkout & pay)
- [ ] Can cancel placed order
- [ ] Can update payment method
- [ ] Can view all orders from all countries
- [ ] Payment method page accessible

## Manager-India (captainmarvel) Testing

- [ ] Can only see India restaurants (2 restaurants)
- [ ] Cannot see America restaurants
- [ ] Can view menu items from India restaurants only
- [ ] Can add items to cart
- [ ] Can create order
- [ ] Can place order (checkout & pay)
- [ ] Can cancel placed order
- [ ] Cannot update payment method (page redirects or shows error)
- [ ] Can view orders from India users only
- [ ] Cannot view orders from America users

## Member-India (thanos) Testing

- [ ] Can only see India restaurants (2 restaurants)
- [ ] Cannot see America restaurants
- [ ] Can view menu items from India restaurants only
- [ ] Can add items to cart
- [ ] Can create order
- [ ] Cannot place order (button hidden or disabled)
- [ ] Cannot cancel order (button hidden or disabled)
- [ ] Cannot update payment method
- [ ] Can only view own orders
- [ ] Cannot view other users' orders

## Country-Based Access Testing

### India Users (captainmarvel, thanos, thor)
- [ ] Only see "Taj Mahal Restaurant" and "Spice Garden"
- [ ] Do not see "Burger Palace" or "Pizza Corner"
- [ ] API returns 403 when trying to access America restaurants

### America Users (captainamerica, travis)
- [ ] Only see "Burger Palace" and "Pizza Corner"
- [ ] Do not see "Taj Mahal Restaurant" or "Spice Garden"
- [ ] API returns 403 when trying to access India restaurants

### Admin (nickfury)
- [ ] Sees all 4 restaurants
- [ ] Can access restaurants from both countries
- [ ] Can view orders from both countries

## API Testing

- [ ] Can login via POST `/auth/login`
- [ ] Receives JWT token in response
- [ ] Can access protected endpoints with token
- [ ] Returns 401 without token
- [ ] Returns 403 for unauthorized actions
- [ ] Country filtering works in GET `/restaurants`
- [ ] Country filtering works in GET `/orders`

## UI/UX Testing

- [ ] Navigation works between pages
- [ ] Cart persists items correctly
- [ ] Order creation shows success message
- [ ] Error messages display correctly
- [ ] Loading states show appropriately
- [ ] Responsive design works on different screen sizes
- [ ] Role-based UI elements show/hide correctly

## Common Issues & Solutions

### Issue: Backend won't start
**Solution**: 
- Check if port 3001 is available
- Delete `food_ordering.db` and run seed again
- Check for TypeScript errors

### Issue: Frontend won't start
**Solution**:
- Check if port 3000 is available
- Clear `.next` folder and rebuild
- Check for TypeScript errors

### Issue: Login fails
**Solution**:
- Verify database is seeded
- Check backend console for errors
- Verify username/password spelling

### Issue: CORS errors
**Solution**:
- Ensure backend is running
- Check CORS config in `backend/src/main.ts`
- Clear browser cache

### Issue: 403 Forbidden errors
**Solution**:
- Verify user role and permissions
- Check country restrictions
- Verify JWT token is valid

## Performance Checks

- [ ] Page load times are reasonable (< 2 seconds)
- [ ] API responses are fast (< 500ms)
- [ ] No memory leaks in browser console
- [ ] Database queries are efficient

## Security Checks

- [ ] Passwords are hashed (not plain text in database)
- [ ] JWT tokens expire after 24 hours
- [ ] API endpoints require authentication
- [ ] Role-based access is enforced
- [ ] Country-based access is enforced
- [ ] Input validation works (try invalid data)

## Final Verification

- [ ] All features from requirements work
- [ ] RBAC is properly implemented
- [ ] Country-based access control works (bonus)
- [ ] No critical errors in console
- [ ] Application is ready for demo

## Demo Script

1. Login as Admin (nickfury)
   - Show all restaurants from both countries
   - Create an order
   - Place the order
   - Update payment method

2. Logout and login as Manager-India (captainmarvel)
   - Show only India restaurants
   - Create an order
   - Place the order
   - Try to access payment method (should fail)

3. Logout and login as Member-India (thanos)
   - Show only India restaurants
   - Create an order
   - Show that place order button is hidden
   - Show only own orders

4. Show country-based restrictions
   - Login as Manager-India, try to access America restaurant (should fail)
   - Login as Admin, show access to all restaurants
