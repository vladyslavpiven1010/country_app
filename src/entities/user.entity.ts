import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CalendarEvent } from './calendar-event.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 'Anonymous' })
  name: string;

  @OneToMany(() => CalendarEvent, (e) => e.user, { cascade: true })
  events: CalendarEvent[];
}
