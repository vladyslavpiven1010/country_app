import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from './user.entity';

@Entity()
@Unique(['user', 'title', 'date'])
export class CalendarEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (u) => u.events, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  title: string;

  @Column()
  date: string;
}
