// src/types.ts

export interface TaxData {
  id: string;
  name: string;
  country: string;
  taxPayerType: string;
  taxId: string;
  status: 'Draft' | 'Published' | 'Archived';
  createdAt: string;
}

export interface Country { // <-- Ensures 'Country' is EXPORTED
  id: string;
  name: string;
}

export interface EditPayload {
  name: string;
  country: string;
}