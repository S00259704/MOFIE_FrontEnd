import { Doctor } from './doctor.model';
import { Patient } from './patient.model';

export type AppointmentType = 'consultation' | 'follow-up' | 'test' | 'certificate' | 'other';
export type AppointmentStatus = 'booked' | 'checked-in' | 'completed' | 'cancelled' | 'no-show';

export const APPOINTMENT_TYPES: AppointmentType[] = [
  'consultation',
  'follow-up',
  'test',
  'certificate',
  'other',
];

// The /api/appointments endpoints fill in these parts of the patient and doctor
export type AppointmentPatient = Pick<
  Patient,
  '_id' | 'firstName' | 'lastName' | 'dateOfBirth' | 'phone' | 'email'
>;
export type AppointmentDoctor = Pick<Doctor, '_id' | 'title' | 'firstName' | 'lastName' | 'specialty'>;

export interface Appointment {
  _id: string;
  patient: AppointmentPatient;
  doctor: AppointmentDoctor;
  start: string;
  end: string;
  type: AppointmentType;
  reason?: string;
  status: AppointmentStatus;
  cancelledAt?: string;
  cancellationReason?: string;
  createdAt?: string;
}

export interface NewAppointment {
  patient: string;
  doctor: string;
  start: string;
  type?: AppointmentType;
  reason?: string;
}

export interface AppointmentFilters {
  date?: string;
  doctor?: string;
  patient?: string;
  status?: string;
}
