import { Body, Controller, Param, Post } from '@nestjs/common';
import { AddHolidayDto } from './dto/add-holiday.dto';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post(':id/calendar/holidays')
  @ApiOkResponse({
    description: 'Adds national holidays to user calendar and returns saved events',
  })
  addHolidays(@Param('id') id: number, @Body() dto: AddHolidayDto) {
    return this.usersService.addHolidays(Number(id), dto);
  }
}
