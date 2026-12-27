import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrganizationService } from '../../../core/services/organization';
import { PortingRequestService } from '../../../core/services/porting-request';
import {
  ApiErrorResponse,
  PhoneNumberResponse,
  PortingRequestResponse,
} from '../../../shared/models/porting-request.model';

@Component({
  selector: 'app-create-request',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-request.html',
  styleUrl: './create-request.scss',
})
export class CreateRequestComponent {
  private readonly fb = inject(FormBuilder);
  private readonly portingRequestService = inject(PortingRequestService);
  protected readonly organizationService = inject(OrganizationService);

  protected readonly form = this.fb.nonNullable.group({
    phoneNumber: [
      '',
      [Validators.required, Validators.pattern(/^01[0-9]{9}$/)],
    ],
  });

  protected readonly submitting = signal(false);
  protected readonly lookingUp = signal(false);
  protected readonly createdRequest = signal<PortingRequestResponse | null>(null);
  protected readonly phoneLookup = signal<PhoneNumberResponse | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  protected get phoneNumberControl() {
    return this.form.controls.phoneNumber;
  }

  protected onLookupNumber(): void {
    if (this.phoneNumberControl.invalid) {
      this.phoneNumberControl.markAsTouched();
      return;
    }

    this.lookingUp.set(true);
    this.errorMessage.set(null);
    this.phoneLookup.set(null);

    this.portingRequestService
      .getPhoneNumberStatus(this.phoneNumberControl.value.trim())
      .subscribe({
        next: (result) => {
          this.phoneLookup.set(result);
          this.lookingUp.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage.set(this.extractErrorMessage(err));
          this.lookingUp.set(false);
        },
      });
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);
    this.createdRequest.set(null);

    this.portingRequestService
      .createRequest({ phoneNumber: this.phoneNumberControl.value.trim() })
      .subscribe({
        next: (response) => {
          this.createdRequest.set(response);
          this.submitting.set(false);
          this.form.reset();
          this.phoneLookup.set(null);
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage.set(this.extractErrorMessage(err));
          this.submitting.set(false);
        },
      });
  }

  private extractErrorMessage(err: HttpErrorResponse): string {
    const apiError = err.error as Partial<ApiErrorResponse> | null;
    if (apiError?.validationErrors) {
      const firstError = Object.values(apiError.validationErrors)[0];
      if (firstError) return firstError;
    }
    return apiError?.message || 'Unable to process request. Please check that the backend is running.';
  }
}
