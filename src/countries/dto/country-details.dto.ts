import { ApiProperty } from '@nestjs/swagger';

export class CountryDetailsDto {
  @ApiProperty()
  countryCode: string;

  @ApiProperty()
  countryName: string;

  @ApiProperty()
  borders: string[];

  @ApiProperty()
  population: { year: number; value: number }[];

  @ApiProperty()
  flagUrl: string | null;
}
