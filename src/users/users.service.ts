import { HttpService } from '@nestjs/axios';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';
import { CalendarEvent } from '../entities/calendar-event.entity';
import { User } from '../entities/user.entity';
import { AddHolidayDto } from './dto/add-holiday.dto';
import { Holiday } from './interfaces';

@Injectable()
export class UsersService {
  private readonly nagerBase: string;

  constructor(
    private http: HttpService,
    cfg: ConfigService,
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(CalendarEvent) private eventsRepo: Repository<CalendarEvent>,
  ) {
    this.nagerBase = cfg.get<string>('NAGER_BASE_URL')!;
  }

  async addHolidays(userId: number, dto: AddHolidayDto) {
    const user = await this.ensureUser(userId);

    const url = `${this.nagerBase}/PublicHolidays/${dto.year}/${dto.countryCode.toUpperCase()}`;
    let holidays: Holiday[] = [];

    try {
      const { data } = await firstValueFrom(this.http.get<Holiday[]>(url));
      holidays = Array.isArray(data) ? data : [];
    } catch {
      throw new InternalServerErrorException('Failed to fetch public holidays');
    }

    const names = (dto.holidays || []).map((s) => s.trim().toLowerCase());
    const filtered = names.length
      ? holidays.filter((h) => names.includes(String(h?.name).trim().toLowerCase()))
      : holidays;

    const saved: CalendarEvent[] = [];

    for (const h of filtered) {
      const exists = await this.eventsRepo.findOne({
        where: { user: { id: user.id }, title: h.name, date: h.date },
      });

      if (exists) {
        throw new ConflictException(
          `Holiday '${h.name}' on '${h.date}' already exists for this user.`,
        );
      }

      const ev = this.eventsRepo.create({
        user,
        title: h.name,
        date: h.date,
      });
      const s = await this.eventsRepo.save(ev);
      saved.push(s);
    }

    return {
      userId: user.id,
      added: saved.length,
      events: await this.eventsRepo.find({
        where: { user: { id: user.id } },
        order: { date: 'ASC' },
      }),
    };
  }

  private async ensureUser(id: number) {
    if (!Number.isFinite(id)) throw new NotFoundException('Invalid user id');
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with this id ${id} does not exist`);
    }
    return user;
  }
}
