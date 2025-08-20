import { ApiProperty } from '@nestjs/swagger';

export class AvailableCountryDto {
  @ApiProperty()
  countryCode: string;

  @ApiProperty()
  name: string;
}
