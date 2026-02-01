import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { Country } from '../../users/entities/user.entity';

export class CreateRestaurantDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(Country)
  country: Country;

  @IsString()
  @IsNotEmpty()
  imageUrl: string;
}
