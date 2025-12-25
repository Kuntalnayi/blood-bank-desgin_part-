import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashbaord',
  imports: [CommonModule],
  templateUrl: './dashbaord.component.html',
  styleUrl: './dashbaord.component.css'
})
export class DashbaordComponent {
 // 🔹 Dummy dashboard stats (UI only)
  stats = [
    {
      title: 'Total Donors',
      value: 1240,
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Blood Units Available',
      value: 860,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Pending Requests',
      value: 18,
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      title: 'Hospitals Registered',
      value: 42,
      color: 'bg-blue-100 text-blue-600'
    }
  ];

  // 🔹 Dummy recent requests
  recentRequests = [
    { hospital: 'City Hospital', bloodGroup: 'A+', units: 5, status: 'Pending' },
    { hospital: 'Life Care', bloodGroup: 'O-', units: 2, status: 'Approved' },
    { hospital: 'Green Cross', bloodGroup: 'B+', units: 3, status: 'Pending' }
  ];

  constructor() {}
}
