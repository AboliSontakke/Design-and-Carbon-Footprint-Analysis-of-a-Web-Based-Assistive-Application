import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarbonMonitorService {

  private emissionFactor = 475;

  private totalEnergy = 0;
  private totalCO2 = 0;

  private totalsSubject = new BehaviorSubject({
    totalEnergy: 0,
    totalCO2: 0
  });

  public totals$ = this.totalsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.initializeCarbonIntensity();
  }

  async initializeCarbonIntensity() {
    try {
      const data: any = await firstValueFrom(
        this.http.get('https://api.thegreenwebfoundation.org/api/v3/ip-to-co2intensity')
      );

      this.emissionFactor = Number(data?.carbon_intensity) || 475;

    } catch {
      console.warn('Using fallback emission factor');
    }
  }

  calculateFromDuration(durationSeconds: number, watts: number = 150) {

    const powerKW = watts / 1000;
    const hours = durationSeconds / 3600;

    const energy = powerKW * hours;
    const co2 = energy * this.emissionFactor;

    this.totalEnergy += energy;
    this.totalCO2 += co2;

    this.totalsSubject.next({
      totalEnergy: this.totalEnergy,
      totalCO2: this.totalCO2
    });

    return { energy, co2 };
  }

  calculateEmission(durationSeconds: number) {
    return this.calculateFromDuration(durationSeconds, 150);
  }

  resetTotals() {
    this.totalEnergy = 0;
    this.totalCO2 = 0;

    this.totalsSubject.next({
      totalEnergy: 0,
      totalCO2: 0
    });
  }
}