import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';
import { CountriesService } from './countries.service';

@ApiTags('countries')
@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  @ApiOkResponse({ description: 'List of available countries from Nager API' })
  getAvailableCountries() {
    return this.countriesService.getAvailableCountries();
  }

  @Get(':code')
  @ApiOkResponse({
    description: 'Country details: border countries (names), population timeline, and flag URL',
  })
  getCountryInfo(@Param('code') code: string) {
    return this.countriesService.getCountryInfo(code.toUpperCase());
  }
}
