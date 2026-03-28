import { Component, OnInit } from '@angular/core';
import { CarbonMonitorService } from '../services/carbon-monitor';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

interface CarbonTotals {
  totalEnergy: number;
  totalCO2: number;
}

@Component({
  selector: 'app-carbon-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carbon-dashboard.html',
  styleUrl: './carbon-dashboard.css'


})

export class CarbonDashboard implements OnInit {

  totals$!: Observable<CarbonTotals>;

  constructor(private carbonService: CarbonMonitorService) {}

  ngOnInit() {
    this.totals$ = this.carbonService.totals$;
  }

  reset() {
    this.carbonService.resetTotals();
  }
}