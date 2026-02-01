import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CountryFilter } from '../auth/decorators/country.decorator';
import { CountryGuard } from '../auth/guards/country.guard';

@Controller('restaurants')
@UseGuards(JwtAuthGuard)
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @CountryFilter()
  @UseGuards(CountryGuard)
  async findAll(@Request() req) {
    return this.restaurantsService.findAll(req.user.country, req.user.role);
  }

  @Get(':id')
  @CountryFilter()
  @UseGuards(CountryGuard)
  async findOne(@Param('id') id: string, @Request() req) {
    return this.restaurantsService.findOne(+id, req.user.country, req.user.role);
  }

  @Post()
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  async create(@Body() createRestaurantDto: CreateRestaurantDto) {
    return this.restaurantsService.create(createRestaurantDto);
  }

  @Get(':id/menu-items')
  @CountryFilter()
  @UseGuards(CountryGuard)
  async getMenuItems(@Param('id') id: string, @Request() req) {
    return this.restaurantsService.getMenuItems(+id, req.user.country, req.user.role);
  }

  @Post('menu-items')
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  async createMenuItem(@Body() createMenuItemDto: CreateMenuItemDto) {
    return this.restaurantsService.createMenuItem(createMenuItemDto);
  }
}
