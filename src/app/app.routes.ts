import { Routes } from '@angular/router';
import { AppointmentList } from './pages/appointments/appointment-list/appointment-list';
import { BookAppointment } from './pages/appointments/book-appointment/book-appointment';
import { Home } from './pages/home/home';
import { PatientDetail } from './pages/patients/patient-detail/patient-detail';
import { PatientForm } from './pages/patients/patient-form/patient-form';
import { PatientList } from './pages/patients/patient-list/patient-list';

export const routes: Routes = [
  { path: '', component: Home, title: 'MOFIE' },
  { path: 'patients', component: PatientList, title: 'Patients' },
  { path: 'patients/new', component: PatientForm, title: 'Add patient' },
  { path: 'patients/:id', component: PatientDetail, title: 'Patient' },
  { path: 'patients/:id/edit', component: PatientForm, title: 'Edit patient' },
  { path: 'appointments', component: AppointmentList, title: 'Appointments' },
  { path: 'appointments/book', component: BookAppointment, title: 'Book appointment' },
  { path: '**', redirectTo: '' },
];
