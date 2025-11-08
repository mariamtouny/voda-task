export type Condition =
  'sunny' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'wind' | 'night';

export interface ForecastRow {
  date: string;                  
  temperatureCelsius: number;
  temperatureFahrenheit: number;
  humidity: number;
}

export function getCondition(row: ForecastRow): Condition {
  const t = row.temperatureCelsius;
  const h = row.humidity;

  if (t <= 0) return 'snow';
  if (h >= 85 && t > 0) return 'storm';
  if (h >= 70) return 'rain';
  if (t >= 27 && h < 70) return 'sunny';
  if (h <= 40 && t >= 12 && t <= 26) return 'wind';
  return 'cloudy';
}

export function schemeFor(cond: Condition): string {
  switch (cond) {
    case 'sunny':  return 'scheme-sunny';
    case 'rain':   return 'scheme-rain';
    case 'storm':  return 'scheme-storm';
    case 'snow':   return 'scheme-snow';
    case 'wind':   return 'scheme-wind';
    default:       return 'scheme-cloudy';
  }
}
