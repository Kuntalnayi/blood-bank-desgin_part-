import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-request-list',
  imports: [CommonModule],
  templateUrl: './request-list.component.html',
  styleUrl: './request-list.component.css'
})
export class RequestListComponent {
requests = [
    {
      hospital: 'City Hospital',
      bloodGroup: 'A+',
      units: 5,
      status: 'Pending'
    },
    {
      hospital: 'Life Care',
      bloodGroup: 'O-',
      units: 2,
      status: 'Approved'
    },
    {
      hospital: 'Green Cross',
      bloodGroup: 'B+',
      units: 3,
      status: 'Rejected'
    }
  ];

  constructor() {}
}
