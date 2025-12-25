import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blood-stock',
  imports: [CommonModule],
  templateUrl: './blood-stock.component.html',
  styleUrl: './blood-stock.component.css'
})
export class BloodStockComponent {
stock = [
    { group: 'A+', units: 120 },
    { group: 'A-', units: 45 },
    { group: 'B+', units: 90 },
    { group: 'B-', units: 30 },
    { group: 'O+', units: 150 },
    { group: 'O-', units: 40 },
    { group: 'AB+', units: 25 },
    { group: 'AB-', units: 10 }
  ];

  constructor() {}
}
