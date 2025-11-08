import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from './services/weather.service';
import { ListComponent } from './components/list/list.component';
import { SearchComponent } from './components/search/search.component';
import { DateFilterComponent } from './components/date-filter/date-filter.component';
import { UnitToggleComponent } from './components/unit-toggle/unit-toggle.component';
import { City } from './interfaces/city';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ListComponent,
    SearchComponent,
    DateFilterComponent,
    UnitToggleComponent,
    MatToolbarModule,
    MatSlideToggleModule,
  ],
  templateUrl: './app.html'
})
export class App implements OnInit {
  cities: City[] = [];
  filteredCities: City[] = [];
  unit: 'C' | 'F' = 'C';
  selectedDate?: string;
  isDark = false;

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark-theme', this.isDark);
  }
  constructor(private weatherService: WeatherService) {}

    ngOnInit() {
      this.weatherService.loadAllCities().subscribe(cities => {
        this.cities = cities;
        this.filteredCities = cities;
      });
    }
  
  

  onSearch(q: string) {
    const query = (q || '').toLowerCase().trim();
    this.filteredCities = query
      ? this.cities.filter(c => c.city.toLowerCase().includes(query))
      : [...this.cities]; 
  }


  onDateChange(date: string) {
    this.selectedDate = date;
  }

  onUnitChange(unit: 'C' | 'F') {
    this.unit = unit;
  }
}
