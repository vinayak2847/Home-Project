import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentMethod } from './entities/payment-method.entity';
import { UpdatePaymentMethodDto } from './dto/update-payment-method.dto';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(PaymentMethod)
    private paymentMethodsRepository: Repository<PaymentMethod>,
  ) {}

  async findOneByUserId(userId: number): Promise<PaymentMethod | null> {
    return this.paymentMethodsRepository.findOne({ where: { userId } });
  }

  async update(userId: number, updatePaymentMethodDto: UpdatePaymentMethodDto): Promise<PaymentMethod> {
    let paymentMethod = await this.findOneByUserId(userId);

    if (!paymentMethod) {
      paymentMethod = this.paymentMethodsRepository.create({
        userId,
        ...updatePaymentMethodDto,
      });
    } else {
      Object.assign(paymentMethod, updatePaymentMethodDto);
    }

    return this.paymentMethodsRepository.save(paymentMethod);
  }
}
