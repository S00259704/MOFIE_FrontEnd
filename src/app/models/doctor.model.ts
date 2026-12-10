export interface Doctor {
  _id: string;
  title: string;
  firstName: string;
  lastName: string;
  registrationNumber: string;
  specialty: string;
  email?: string;
  phone?: string;
  appointmentLengthMinutes: number;
  active: boolean;
}

export interface Slot {
  start: string;
  end: string;
}

export interface SlotsResponse {
  doctor: string;
  date: string;
  slots: Slot[];
}
