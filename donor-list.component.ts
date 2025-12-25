import { Component } from '@angular/core';

@Component({
  selector: 'app-donor-list',
  imports: [],
  templateUrl: './donor-list.component.html',
  styleUrl: './donor-list.component.css'
})
export class DonorListComponent {
 donor = {
    name: 'Rahul Sharma',
    bloodGroup: 'A+',
    phone: '9876543210',
    city: 'Mumbai',
    age: 26,
    gender: 'Male',
    status: 'Active'
  };

  constructor() {}
}
