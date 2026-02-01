import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { MenuItem } from './menu-item.entity';
import { Country } from '../../users/entities/user.entity';

@Entity()
export class Restaurant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column({
    type: 'text',
    enum: Country,
  })
  country: Country;

  @Column()
  imageUrl: string;

  @OneToMany(() => MenuItem, (menuItem) => menuItem.restaurant, { cascade: true })
  menuItems: MenuItem[];
}
