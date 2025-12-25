// request.model.ts
export interface BloodRequest {
  id: string;
  hospitalName: string;
  hospitalEmail?: string;
  bloodGroup: string;
  requiredUnits: number;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
  requestedDate: string;
  approvedDate?: string;
  remarks?: string;
}
