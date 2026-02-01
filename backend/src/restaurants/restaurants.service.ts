import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Restaurant } from './entities/restaurant.entity';
import { MenuItem } from './entities/menu-item.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { Country } from '../users/entities/user.entity';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantsRepository: Repository<Restaurant>,
    @InjectRepository(MenuItem)
    private menuItemsRepository: Repository<MenuItem>,
  ) {}

  async findAll(userCountry?: Country, userRole?: string): Promise<Restaurant[]> {
    let query = this.restaurantsRepository.createQueryBuilder('restaurant')
      .leftJoinAndSelect('restaurant.menuItems', 'menuItem');

    // Apply country filter for non-admin users
    if (userRole !== 'admin' && userCountry) {
      query = query.where('restaurant.country = :country', { country: userCountry });
    }

    return query.getMany();
  }

  async findOne(id: number, userCountry?: Country, userRole?: string): Promise<Restaurant> {
    let query = this.restaurantsRepository.createQueryBuilder('restaurant')
      .leftJoinAndSelect('restaurant.menuItems', 'menuItem')
      .where('restaurant.id = :id', { id });

    // Apply country filter for non-admin users
    if (userRole !== 'admin' && userCountry) {
      query = query.andWhere('restaurant.country = :country', { country: userCountry });
    }

    const restaurant = await query.getOne();
    
    if (!restaurant) {
      throw new ForbiddenException('Restaurant not found or access denied');
    }

    return restaurant;
  }

  async create(createRestaurantDto: CreateRestaurantDto): Promise<Restaurant> {
    const restaurant = this.restaurantsRepository.create(createRestaurantDto);
    return this.restaurantsRepository.save(restaurant);
  }

  async createMenuItem(createMenuItemDto: CreateMenuItemDto): Promise<MenuItem> {
    const menuItem = this.menuItemsRepository.create(createMenuItemDto);
    return this.menuItemsRepository.save(menuItem);
  }

  async getMenuItems(restaurantId: number, userCountry?: Country, userRole?: string): Promise<MenuItem[]> {
    let query = this.menuItemsRepository.createQueryBuilder('menuItem')
      .leftJoin('menuItem.restaurant', 'restaurant')
      .where('menuItem.restaurantId = :restaurantId', { restaurantId });

    // Apply country filter for non-admin users
    if (userRole !== 'admin' && userCountry) {
      query = query.andWhere('restaurant.country = :country', { country: userCountry });
    }

    return query.getMany();
  }
}
