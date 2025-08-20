export interface CountryInfo {
  commonName?: string;
  officialName?: string;
  countryCode: string;
  borders?: {
    commonName?: string;
    officialName?: string;
    countryCode: string;
  }[];
}

export interface PopulationCount {
  year?: number;
  value?: number;
  Year?: number;
  Value?: number;
  date?: number;
  population?: number;
}

export interface PopulationResponse {
  data?: {
    populationCounts?: { year?: number; value?: number }[];
    population?: { year?: number; value?: number }[];
  };
}

export interface FlagResponse {
  data?: { flag?: string; flag_url?: string };
  flag?: string;
}
