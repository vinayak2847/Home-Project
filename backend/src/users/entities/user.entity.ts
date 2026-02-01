import { Entity, Column, PrimaryGeneratedColumn, OneToMany, OneToOne } from 'typeorm';
import { Order } from '../../orders/entities/order.entity';
import { PaymentMethod } from '../../payments/entities/payment-method.entity';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  MEMBER = 'member',
}

export enum Country {
  INDIA = 'India',
  AMERICA = 'America',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column()
  name: string;

  @Column({
    type: 'text',
    enum: UserRole,
    default: UserRole.MEMBER,
  })
  role: UserRole;

  @Column({
    type: 'text',
    enum: Country,
    nullable: true,
  })
  country: Country;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @OneToOne(() => PaymentMethod, (paymentMethod) => paymentMethod.user, { cascade: true })
  paymentMethod: PaymentMethod;
}
