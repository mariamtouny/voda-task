import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { WeatherIconComponent } from '../../ui/weather-icon/weather-icon.component';
import { getCondition, schemeFor, type ForecastRow } from '../../utils/condition';
import { MatIcon } from '@angular/material/icon';

export interface City {
  id: number;
  city: string;
  forecast: ForecastRow[];
}

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTooltipModule, WeatherIconComponent, MatIcon],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.css'
})
export class WeatherCardComponent {
  @Input({ required: true }) city!: City;
  @Input() unit: 'C' | 'F' = 'C';
  @Input() selectedDate?: string;

  today = new Date().toISOString().slice(0, 10);

  get selected(): ForecastRow {
    const rows = this.city?.forecast ?? [];
    if (!rows.length) return { date: this.today, temperatureCelsius: 0, temperatureFahrenheit: 32, humidity: 0 };

    if (this.selectedDate) {
      const exact = rows.find(r => r.date === this.selectedDate);
      if (exact) return exact;
    }
    return [...rows].sort((a, b) => (a.date < b.date ? 1 : -1))[0];
  }

  condOf(row: ForecastRow) { return getCondition(row); }
  scheme(row: ForecastRow) { return schemeFor(this.condOf(row)); }

  temp(row: ForecastRow) {
    return this.unit === 'C'
      ? `${row.temperatureCelsius}°C`
      : `${row.temperatureFahrenheit}°F`;
  }
}
