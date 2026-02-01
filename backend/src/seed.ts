import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole, Country } from './users/entities/user.entity';
import { Restaurant } from './restaurants/entities/restaurant.entity';
import { MenuItem } from './restaurants/entities/menu-item.entity';
import { Order } from './orders/entities/order.entity';
import { OrderItem } from './orders/entities/order-item.entity';
import { PaymentMethod } from './payments/entities/payment-method.entity';

export async function seed() {
  const dataSource = new DataSource({
    type: 'sqlite',
    database: 'food_ordering.db',
    entities: [User, Restaurant, MenuItem, Order, OrderItem, PaymentMethod],
    synchronize: true,
  });

  await dataSource.initialize();

  const userRepository = dataSource.getRepository(User);
  const restaurantRepository = dataSource.getRepository(Restaurant);
  const menuItemRepository = dataSource.getRepository(MenuItem);
  const orderItemRepository = dataSource.getRepository(OrderItem);
  const orderRepository = dataSource.getRepository(Order);
  const paymentMethodRepository = dataSource.getRepository(PaymentMethod);

  // Clear existing data (in correct order due to foreign keys)
  // Use clear() instead of delete({}) to avoid empty criteria error
  await orderItemRepository.clear();
  await orderRepository.clear();
  await paymentMethodRepository.clear();
  await menuItemRepository.clear();
  await restaurantRepository.clear();
  await userRepository.clear();

  // Create users
  const admin = userRepository.create({
    username: 'nickfury',
    password: await bcrypt.hash('admin123', 10),
    name: 'Nick Fury',
    role: UserRole.ADMIN,
    country: null, // Admin has no country restriction
  });

  const managerIndia = userRepository.create({
    username: 'captainmarvel',
    password: await bcrypt.hash('manager123', 10),
    name: 'Captain Marvel',
    role: UserRole.MANAGER,
    country: Country.INDIA,
  });

  const managerAmerica = userRepository.create({
    username: 'captainamerica',
    password: await bcrypt.hash('manager123', 10),
    name: 'Captain America',
    role: UserRole.MANAGER,
    country: Country.AMERICA,
  });

  const memberIndia1 = userRepository.create({
    username: 'thanos',
    password: await bcrypt.hash('member123', 10),
    name: 'Thanos',
    role: UserRole.MEMBER,
    country: Country.INDIA,
  });

  const memberIndia2 = userRepository.create({
    username: 'thor',
    password: await bcrypt.hash('member123', 10),
    name: 'Thor',
    role: UserRole.MEMBER,
    country: Country.INDIA,
  });

  const memberAmerica = userRepository.create({
    username: 'travis',
    password: await bcrypt.hash('member123', 10),
    name: 'Travis',
    role: UserRole.MEMBER,
    country: Country.AMERICA,
  });

  await userRepository.save([admin, managerIndia, managerAmerica, memberIndia1, memberIndia2, memberAmerica]);

  // Create restaurants for India
  const restaurantIndia1 = restaurantRepository.create({
    name: 'Taj Mahal Restaurant',
    description: 'Authentic Indian cuisine with traditional flavors',
    country: Country.INDIA,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  });

  const restaurantIndia2 = restaurantRepository.create({
    name: 'Spice Garden',
    description: 'Modern Indian fusion restaurant',
    country: Country.INDIA,
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  });

  // Create restaurants for America
  const restaurantAmerica1 = restaurantRepository.create({
    name: 'Burger Palace',
    description: 'Classic American burgers and fries',
    country: Country.AMERICA,
    imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  });

  const restaurantAmerica2 = restaurantRepository.create({
    name: 'Pizza Corner',
    description: 'New York style pizza and Italian dishes',
    country: Country.AMERICA,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  });

  const savedRestaurants = await restaurantRepository.save([
    restaurantIndia1,
    restaurantIndia2,
    restaurantAmerica1,
    restaurantAmerica2,
  ]);

  // Create menu items for India restaurants
  const menuItemsIndia1 = [
    menuItemRepository.create({
      name: 'Biryani',
      description: 'Fragrant basmati rice with spiced meat',
      price: 350,
      imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[0].id,
    }),
    menuItemRepository.create({
      name: 'Naan Bread',
      description: 'Freshly baked traditional Indian bread',
      price: 50,
      imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[0].id,
    }),
  ];

  const menuItemsIndia2 = [
    menuItemRepository.create({
      name: 'Paneer Tikka',
      description: 'Grilled cottage cheese with spices',
      price: 300,
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[1].id,
    }),
    menuItemRepository.create({
      name: 'Dal Makhani',
      description: 'Creamy black lentils',
      price: 250,
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[1].id,
    }),
  ];

  // Create menu items for America restaurants
  const menuItemsAmerica1 = [
    menuItemRepository.create({
      name: 'Classic Cheeseburger',
      description: 'Beef patty with cheese, lettuce, and special sauce',
      price: 8.99,
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[2].id,
    }),
    menuItemRepository.create({
      name: 'French Fries',
      description: 'Crispy golden fries',
      price: 3.99,
      imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[2].id,
    }),
  ];

  const menuItemsAmerica2 = [
    menuItemRepository.create({
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato, mozzarella, and basil',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[3].id,
    }),
    menuItemRepository.create({
      name: 'Pepperoni Pizza',
      description: 'Pizza with pepperoni and cheese',
      price: 16.99,
      imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[3].id,
    }),
    menuItemRepository.create({
      name: 'Caesar Salad',
      description: 'Fresh romaine lettuce with caesar dressing',
      price: 9.99,
      imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      restaurantId: savedRestaurants[3].id,
    }),
  ];

  await menuItemRepository.save([
    ...menuItemsIndia1,
    ...menuItemsIndia2,
    ...menuItemsAmerica1,
    ...menuItemsAmerica2,
  ]);

  console.log('Database seeded successfully!');
  await dataSource.destroy();
}
