import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GENDERS, Gender, Patient, PatientInput } from '../../../models/patient.model';
import { PatientService } from '../../../services/patient.service';
import { apiErrorMessage } from '../../../utils/api-error';

// Used for both "Add patient" (/patients/new) and "Edit patient" (/patients/:id/edit)
@Component({
  selector: 'app-patient-form',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrl: './patient-form.css',
  templateUrl: './patient-form.html',
})
export class PatientForm {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly patientService = inject(PatientService);

  protected readonly id = this.route.snapshot.paramMap.get('id');
  protected readonly genders = GENDERS;
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  protected readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    dateOfBirth: ['', Validators.required],
    gender: [''],
    phone: ['', Validators.required],
    email: ['', Validators.email],
    address: this.fb.nonNullable.group({
      line1: [''],
      line2: [''],
      town: [''],
      county: [''],
      eircode: [''],
    }),
    emergencyContact: this.fb.nonNullable.group({
      name: [''],
      phone: [''],
      relationship: [''],
    }),
    active: [true],
  });

  constructor() {
    if (this.id) {
      this.loading.set(true);
      this.patientService.get(this.id).subscribe({
        next: (p) => {
          this.fill(p);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(apiErrorMessage(err));
          this.loading.set(false);
        },
      });
    }
  }

  protected invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && control.touched;
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please fill in the required fields.');
      return;
    }

    const { gender, ...rest } = this.form.getRawValue();
    const patient: PatientInput = { ...rest };
    // An empty gender would fail the backend's list of allowed values, so leave it out
    if (gender) patient.gender = gender as Gender;

    this.saving.set(true);
    this.error.set('');
    const request = this.id
      ? this.patientService.update(this.id, patient)
      : this.patientService.create(patient);

    request.subscribe({
      next: (saved) => this.router.navigate(['/patients', saved._id]),
      error: (err) => {
        this.error.set(apiErrorMessage(err));
        this.saving.set(false);
      },
    });
  }

  private fill(p: Patient): void {
    this.form.setValue({
      firstName: p.firstName,
      lastName: p.lastName,
      dateOfBirth: p.dateOfBirth?.slice(0, 10) ?? '',
      gender: p.gender ?? '',
      phone: p.phone ?? '',
      email: p.email ?? '',
      address: {
        line1: p.address?.line1 ?? '',
        line2: p.address?.line2 ?? '',
        town: p.address?.town ?? '',
        county: p.address?.county ?? '',
        eircode: p.address?.eircode ?? '',
      },
      emergencyContact: {
        name: p.emergencyContact?.name ?? '',
        phone: p.emergencyContact?.phone ?? '',
        relationship: p.emergencyContact?.relationship ?? '',
      },
      active: p.active,
    });
  }
}
