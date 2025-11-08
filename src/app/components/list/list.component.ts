import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherCardComponent, City } from '../weather-card/weather-card.component';

function dedupeCities(items: City[]): City[] {
  const map = new Map<number, City>();
  for (const c of items ?? []) if (!map.has(c.id)) map.set(c.id, c);
  return Array.from(map.values());
}

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, WeatherCardComponent],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'], 
})
export class ListComponent {
  private _cities: City[] = [];
  uniqueCities: City[] = [];

  @Input() unit: 'C' | 'F' = 'C';
  @Input() selectedDate?: string;

  @Input() set cities(value: City[]) {
    this._cities = value ?? [];
    this.uniqueCities = dedupeCities(this._cities);
  }
  get cities() { return this._cities; }

  trackById = (_: number, c: City) => c.id;
}
