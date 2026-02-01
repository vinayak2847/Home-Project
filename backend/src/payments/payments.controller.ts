import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdatePaymentMethodDto } from './dto/update-payment-method.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('method')
  async getPaymentMethod(@Request() req) {
    return this.paymentsService.findOneByUserId(req.user.userId);
  }

  @Put('method')
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  async updatePaymentMethod(@Body() updatePaymentMethodDto: UpdatePaymentMethodDto, @Request() req) {
    return this.paymentsService.update(req.user.userId, updatePaymentMethodDto);
  }
}
