import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrganizationService } from '../../../core/services/organization';
import { PortingRequestService } from '../../../core/services/porting-request';
import {
  ApiErrorResponse,
  PortingRequestResponse,
  PortingStatus,
} from '../../../shared/models/porting-request.model';

@Component({
  selector: 'app-request-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './request-list.html',
  styleUrl: './request-list.scss',
})
export class RequestListComponent {
  private readonly portingRequestService = inject(PortingRequestService);
  protected readonly organizationService = inject(OrganizationService);

  protected readonly requests = signal<PortingRequestResponse[]>([]);
  protected readonly loading = signal(false);
  protected readonly processingId = signal<number | null>(null);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly statusFilter = signal<PortingStatus | 'ALL'>('ALL');

  protected readonly statuses: readonly (PortingStatus | 'ALL')[] = [
    'ALL',
    'PENDING',
    'ACCEPTED',
    'REJECTED',
    'CANCELED',
  ];

  protected readonly filteredRequests = computed(() => {
    const filter = this.statusFilter();
    const list = this.requests();
    return filter === 'ALL' ? list : list.filter((req) => req.status === filter);
  });

  constructor() {
    effect(() => {
      // Automatically reload whenever the active organization changes
      this.organizationService.currentOrganizationKey();
      this.loadRequests();
    });
  }

  protected loadRequests(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.portingRequestService.getAllRequests().subscribe({
      next: (data) => {
        this.requests.set(data);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(this.extractErrorMessage(err));
        this.loading.set(false);
      },
    });
  }

  protected canRespond(request: PortingRequestResponse): boolean {
    const currentOrgName = this.organizationService.currentOrganization().name;
    return request.status === 'PENDING' && request.donorOperator === currentOrgName;
  }

  protected respondToRequest(id: number, status: 'ACCEPTED' | 'REJECTED'): void {
    this.processingId.set(id);
    this.errorMessage.set(null);

    this.portingRequestService.updateStatus(id, status).subscribe({
      next: (updated) => {
        this.requests.update((items) =>
          items.map((item) => (item.id === updated.id ? updated : item))
        );
        this.processingId.set(null);
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(this.extractErrorMessage(err));
        this.processingId.set(null);
      },
    });
  }

  private extractErrorMessage(err: HttpErrorResponse): string {
    const apiError = err.error as Partial<ApiErrorResponse> | null;
    return apiError?.message || 'Unable to load porting requests. Please check that the backend is running.';
  }
}
