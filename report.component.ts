import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-report',
  imports: [CommonModule],
  templateUrl: './report.component.html',
  styleUrl: './report.component.css'
})
export class ReportComponent {
 reports = [
    { title: 'Monthly Donations', value: '320 Units' },
    { title: 'Total Active Donors', value: '980' },
    { title: 'Blood Used This Month', value: '210 Units' }
  ];

  constructor() {}
}
