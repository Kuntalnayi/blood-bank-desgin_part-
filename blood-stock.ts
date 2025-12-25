// blood-stock.model.ts
export interface BloodStock {
  id?: string;
  bloodGroup: string;   // A+, O-, etc
  unitsAvailable: number;
  lastUpdated?: string; // ISO date
}
