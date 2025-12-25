import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-donors',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './add-donors.component.html',
  styleUrl: './add-donors.component.css'
})
export class AddDonorsComponent {
// 🔹 Reactive Form (without FormBuilder)
  donorForm = new FormGroup({
    name: new FormControl('', Validators.required),
    bloodGroup: new FormControl('', Validators.required),
    phone: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ]),
    city: new FormControl('', Validators.required),
    age: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required)
  });

  constructor() {}

  submit() {
    if (this.donorForm.invalid) {
      this.donorForm.markAllAsTouched();
      return;
    }

    // UI-only dummy submit
    console.log('Donor Form Data (Dummy):', this.donorForm.value);
  }

  // 🔹 getters for clean HTML
  get name() { return this.donorForm.get('name'); }
  get bloodGroup() { return this.donorForm.get('bloodGroup'); }
  get phone() { return this.donorForm.get('phone'); }
  get city() { return this.donorForm.get('city'); }
  get age() { return this.donorForm.get('age'); }
  get gender() { return this.donorForm.get('gender'); }
}
