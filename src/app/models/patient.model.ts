export type Gender = 'female' | 'male' | 'other' | 'prefer-not-to-say';

export const GENDERS: Gender[] = ['female', 'male', 'other', 'prefer-not-to-say'];

export interface Address {
  line1?: string;
  line2?: string;
  town?: string;
  county?: string;
  eircode?: string;
}

export interface EmergencyContact {
  name?: string;
  phone?: string;
  relationship?: string;
}

export interface Patient {
  _id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender?: Gender;
  email?: string;
  phone: string;
  address?: Address;
  emergencyContact?: EmergencyContact;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// What the form sends when creating or editing a patient
export type PatientInput = Omit<Patient, '_id' | 'active' | 'createdAt' | 'updatedAt'> & {
  active?: boolean;
};
