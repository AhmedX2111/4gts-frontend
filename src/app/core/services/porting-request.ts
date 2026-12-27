import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  CreatePortingRequest,
  PhoneNumberResponse,
  PortingRequestResponse,
  UpdatePortingStatusRequest,
} from '../../shared/models/porting-request.model';

@Injectable({
  providedIn: 'root',
})
export class PortingRequestService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1';

  getAllRequests(): Observable<PortingRequestResponse[]> {
    return this.http.get<PortingRequestResponse[]>(`${this.baseUrl}/porting-requests`);
  }

  createRequest(payload: CreatePortingRequest): Observable<PortingRequestResponse> {
    return this.http.post<PortingRequestResponse>(`${this.baseUrl}/porting-requests`, payload);
  }

  updateStatus(
    id: number,
    status: UpdatePortingStatusRequest['status']
  ): Observable<PortingRequestResponse> {
    return this.http.patch<PortingRequestResponse>(
      `${this.baseUrl}/porting-requests/${id}/status`,
      { status }
    );
  }

  getPhoneNumberStatus(phoneNumber: string): Observable<PhoneNumberResponse> {
    return this.http.get<PhoneNumberResponse>(`${this.baseUrl}/phone-numbers/${phoneNumber}`);
  }
}
