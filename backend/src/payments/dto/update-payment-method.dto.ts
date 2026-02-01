import { IsString, IsNotEmpty, Matches } from 'class-validator';

export class UpdatePaymentMethodDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{16}$/, { message: 'Card number must be 16 digits' })
  cardNumber: string;

  @IsString()
  @IsNotEmpty()
  cardHolderName: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{2}\/\d{2}$/, { message: 'Expiry date must be in MM/YY format' })
  expiryDate: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{3}$/, { message: 'CVV must be 3 digits' })
  cvv: string;
}
