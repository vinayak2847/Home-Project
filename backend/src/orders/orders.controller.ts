import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CountryFilter } from '../auth/decorators/country.decorator';
import { CountryGuard } from '../auth/guards/country.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() createOrderDto: CreateOrderDto, @Request() req) {
    return this.ordersService.create(createOrderDto, req.user.userId);
  }

  @Get()
  @CountryFilter()
  @UseGuards(CountryGuard)
  async findAll(@Request() req) {
    return this.ordersService.findAll(req.user.userId, req.user.country, req.user.role);
  }

  @Get(':id')
  @CountryFilter()
  @UseGuards(CountryGuard)
  async findOne(@Param('id') id: string, @Request() req) {
    return this.ordersService.findOne(+id, req.user.userId, req.user.country, req.user.role);
  }

  @Patch(':id/place')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @UseGuards(RolesGuard, CountryGuard)
  @CountryFilter()
  async placeOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.placeOrder(+id, req.user.userId, req.user.country, req.user.role);
  }

  @Patch(':id/cancel')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @UseGuards(RolesGuard, CountryGuard)
  @CountryFilter()
  async cancelOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.cancelOrder(+id, req.user.userId, req.user.country, req.user.role);
  }
}
