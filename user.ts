// user.model.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Staff' | 'Hospital';
  isActive: boolean;
  createdAt?: string;
}
