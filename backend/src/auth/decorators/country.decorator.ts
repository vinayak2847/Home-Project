import { SetMetadata } from '@nestjs/common';

export const COUNTRY_KEY = 'country';
export const CountryFilter = () => SetMetadata(COUNTRY_KEY, true);
