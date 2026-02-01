import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { MenuItem } from '../restaurants/entities/menu-item.entity';
import { Country } from '../users/entities/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    @InjectRepository(MenuItem)
    private menuItemsRepository: Repository<MenuItem>,
  ) {}

  async create(createOrderDto: CreateOrderDto, userId: number): Promise<Order> {
    const order = this.ordersRepository.create({
      userId,
      status: OrderStatus.PENDING,
      totalAmount: 0,
    });

    const savedOrder = await this.ordersRepository.save(order);
    let totalAmount = 0;

    for (const item of createOrderDto.items) {
      const menuItem = await this.menuItemsRepository.findOne({ where: { id: item.menuItemId } });
      if (!menuItem) {
        throw new NotFoundException(`Menu item with ID ${item.menuItemId} not found`);
      }

      const orderItem = this.orderItemsRepository.create({
        orderId: savedOrder.id,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
      });

      await this.orderItemsRepository.save(orderItem);
      totalAmount += menuItem.price * item.quantity;
    }

    savedOrder.totalAmount = totalAmount;
    return this.ordersRepository.save(savedOrder);
  }

  async findAll(userId: number, userCountry?: Country, userRole?: string): Promise<Order[]> {
    let query = this.ordersRepository.createQueryBuilder('order')
      .leftJoinAndSelect('order.orderItems', 'orderItem')
      .leftJoinAndSelect('orderItem.menuItem', 'menuItem')
      .leftJoinAndSelect('menuItem.restaurant', 'restaurant')
      .leftJoin('order.user', 'user')
      .addSelect(['user.id', 'user.username', 'user.name', 'user.country']);

    // Apply country filter for non-admin users
    if (userRole !== 'admin' && userCountry) {
      query = query.where('user.country = :country', { country: userCountry });
    } else if (userRole === 'admin') {
      // Admin can see all orders
      query = query.where('1=1');
    } else {
      // Regular users can only see their own orders
      query = query.where('order.userId = :userId', { userId });
    }

    return query.getMany();
  }

  async findOne(id: number, userId: number, userCountry?: Country, userRole?: string): Promise<Order> {
    let query = this.ordersRepository.createQueryBuilder('order')
      .leftJoinAndSelect('order.orderItems', 'orderItem')
      .leftJoinAndSelect('orderItem.menuItem', 'menuItem')
      .leftJoinAndSelect('menuItem.restaurant', 'restaurant')
      .leftJoin('order.user', 'user')
      .addSelect(['user.id', 'user.username', 'user.name', 'user.country'])
      .where('order.id = :id', { id });

    const order = await query.getOne();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    // Check access: Admin can access all, Managers/Members can only access orders from their country
    if (userRole !== 'admin') {
      if (userCountry && order.user.country !== userCountry) {
        throw new ForbiddenException('Access denied: Order belongs to different country');
      }
      // Regular members can only see their own orders
      if (userRole === 'member' && order.userId !== userId) {
        throw new ForbiddenException('Access denied: You can only view your own orders');
      }
    }

    return order;
  }

  async placeOrder(id: number, userId: number, userCountry?: Country, userRole?: string): Promise<Order> {
    const order = await this.findOne(id, userId, userCountry, userRole);
    
    if (order.status !== OrderStatus.PENDING) {
      throw new ForbiddenException('Only pending orders can be placed');
    }

    order.status = OrderStatus.PLACED;
    return this.ordersRepository.save(order);
  }

  async cancelOrder(id: number, userId: number, userCountry?: Country, userRole?: string): Promise<Order> {
    const order = await this.findOne(id, userId, userCountry, userRole);
    
    if (order.status === OrderStatus.CANCELLED) {
      throw new ForbiddenException('Order is already cancelled');
    }

    if (order.status === OrderStatus.PLACED) {
      order.status = OrderStatus.CANCELLED;
      return this.ordersRepository.save(order);
    }

    throw new ForbiddenException('Only placed orders can be cancelled');
  }
}
