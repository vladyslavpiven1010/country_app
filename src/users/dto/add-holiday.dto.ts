import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsISO31661Alpha2, IsNumber, IsOptional, IsString } from 'class-validator';

export class AddHolidayDto {
  @ApiProperty({ example: 'US' })
  @IsISO31661Alpha2()
  countryCode: string;

  @ApiProperty({ example: 2025 })
  @IsNumber()
  year: number;

  @ApiProperty({ example: ["New Year's Day", 'Independence Day'], required: false, isArray: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  holidays?: string[];
}
