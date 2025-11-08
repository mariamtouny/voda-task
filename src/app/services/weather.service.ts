import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { City } from '../interfaces/city';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiUrl = environment.apiUrl;
  private citiesSubject = new BehaviorSubject<City[]>([]);
  cities$ = this.citiesSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadAllCities() {
    return this.http.get<City[]>(`${this.apiUrl}/forecast`).pipe(
      tap((cities) => this.citiesSubject.next(cities))
    );
  }

  getCityById(id: number) {
    return this.http.get<City>(`${this.apiUrl}/cityForecast/${id}`);
  }

  searchCity(name: string) {
    const all = this.citiesSubject.value;
    return all.filter((c) =>
      c.city.toLowerCase().includes(name.toLowerCase())
    );
  }
}