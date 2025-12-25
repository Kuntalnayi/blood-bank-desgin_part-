// donor.model.ts
export interface Donor {
  id: string;                 // unique donor id
  name: string;               // full name
  email: string;              // email address
  phone: string;              // contact number
  bloodGroup: string;         // A+, A-, B+, etc
  gender?: 'Male' | 'Female' | 'Other';
  age?: number;
  city?: string;
  address?: string;
  lastDonationDate?: string;  // ISO date
  totalDonations?: number;
  isActive: boolean;          // eligible or blocked
  createdAt?: string;
}
