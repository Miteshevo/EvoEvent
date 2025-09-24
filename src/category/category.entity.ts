import { User } from 'src/users/users.entity';
import { Event } from '../event/event.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => User, (user) => user.categories, { cascade: true })
  user: User;

  @OneToMany(() => Event, (event) => event.category, { cascade: true })
  events: Event[];
}
