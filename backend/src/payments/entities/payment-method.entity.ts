import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class PaymentMethod {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => User, (user) => user.paymentMethod)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ unique: true })
  userId: number;

  @Column()
  cardNumber: string;

  @Column()
  cardHolderName: string;

  @Column()
  expiryDate: string;

  @Column()
  cvv: string;
}
