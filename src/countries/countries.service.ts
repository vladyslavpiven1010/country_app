import { HttpService } from '@nestjs/axios';
import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AvailableCountryDto, CountryDetailsDto } from './dto';
import { CountryInfo, FlagResponse, PopulationCount, PopulationResponse } from './interfaces';

@Injectable()
export class CountriesService {
  private readonly nagerBase: string;
  private readonly cnBase: string;

  constructor(
    private http: HttpService,
    cfg: ConfigService,
  ) {
    this.nagerBase = cfg.get<string>('NAGER_BASE_URL')!;
    this.cnBase = cfg.get<string>('COUNTRIES_NOW_BASE_URL')!;
  }

  async getAvailableCountries(): Promise<AvailableCountryDto[]> {
    const { data } = await this.http.axiosRef.get<AvailableCountryDto[]>(
      'https://date.nager.at/api/v3/AvailableCountries',
    );
    return data;
  }

  async getCountryInfo(code: string): Promise<CountryDetailsDto> {
    try {
      const upperCode = code.toUpperCase();
      const availableCountries = await this.getAvailableCountries();
      const isValid = availableCountries.some((c) => c.countryCode.toUpperCase() === upperCode);

      if (!isValid) {
        throw new NotFoundException(`Invalid or unsupported country code: '${code}'`);
      }

      const infoUrl = `${this.nagerBase}/CountryInfo/${upperCode}`;
      const { data: info } = await firstValueFrom(this.http.get<CountryInfo>(infoUrl));

      const countryName: string = info?.commonName || info?.officialName || upperCode;

      const borders: string[] = Array.isArray(info?.borders)
        ? info.borders.map((b) => b?.commonName || b?.officialName || b?.countryCode)
        : [];

      const population = await this.fetchPopulation(countryName, info?.officialName);
      const flagUrl = await this.fetchFlag(countryName, info?.officialName);

      return { countryCode: upperCode, countryName, borders, population, flagUrl };
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to fetch country info');
    }
  }

  private async fetchPopulation(name: string, altName?: string) {
    const path = `${this.cnBase}/countries/population`;
    const tryNames = [name, altName].filter(Boolean) as string[];

    for (const n of tryNames) {
      const { data } = await firstValueFrom(
        this.http.post<PopulationResponse>(path, { country: n }),
      );

      const counts = data?.data?.populationCounts || data?.data?.population || [];

      return (counts as PopulationCount[])
        .map((c) => ({
          year: Number(c.year ?? c.Year ?? c.date),
          value: Number(c.value ?? c.Value ?? c.population),
        }))
        .filter((x) => Number.isFinite(x.year) && Number.isFinite(x.value));
    }

    return [];
  }

  private async fetchFlag(name: string, altName?: string) {
    const path = `${this.cnBase}/countries/flag/images`;
    const tryNames = [name, altName].filter(Boolean) as string[];

    for (const n of tryNames) {
      const response = await firstValueFrom(this.http.post<FlagResponse>(path, { country: n }));
      const url = response.data?.data?.flag || response.data?.data?.flag_url || response.data?.flag;
      if (url) return url;
    }
    return null;
  }
}
