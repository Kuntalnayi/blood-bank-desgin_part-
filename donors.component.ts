import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-donors',
  imports: [CommonModule],
  templateUrl: './donors.component.html',
  styleUrl: './donors.component.css'
})
export class DonorsComponent {
donors = [
    {
      name: 'Rahul Sharma',
      bloodGroup: 'A+',
      phone: '9876543210',
      city: 'Delhi',
      status: 'Active'
    },
    {
      name: 'Anita Patel',
      bloodGroup: 'O-',
      phone: '9123456789',
      city: 'Ahmedabad',
      status: 'Inactive'
    },
    {
      name: 'Mohit Verma',
      bloodGroup: 'B+',
      phone: '9988776655',
      city: 'Mumbai',
      status: 'Active'
    }
  ];

  constructor() {}
}
