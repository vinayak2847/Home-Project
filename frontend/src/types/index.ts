export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  MEMBER = 'member',
}

export enum Country {
  INDIA = 'India',
  AMERICA = 'America',
}

export interface User {
  id: number;
  username: string;
  name: string;
  role: UserRole;
  country: Country | null;
}

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  country: Country;
  imageUrl: string;
  menuItems?: MenuItem[];
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  restaurantId: number;
}

export interface OrderItem {
  id?: number;
  menuItemId: number;
  quantity: number;
  price?: number;
  menuItem?: MenuItem;
}

export interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: 'pending' | 'placed' | 'cancelled';
  createdAt: string;
  orderItems: OrderItem[];
}

export interface PaymentMethod {
  id: number;
  userId: number;
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
}
