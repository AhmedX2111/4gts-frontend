export type PortingStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELED';

export interface PortingRequestResponse {
  id: number;
  phoneNumber: string;
  recipientOperator: string;
  donorOperator: string;
  status: PortingStatus;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
}

export interface CreatePortingRequest {
  phoneNumber: string;
}

export interface UpdatePortingStatusRequest {
  status: 'ACCEPTED' | 'REJECTED';
}

export interface PhoneNumberResponse {
  phoneNumber: string;
  ported: boolean;
  status: 'PORTED' | 'ORIGINAL';
  currentOperator: string;
  originalOperator: string;
  hasPendingRequest: boolean;
}

export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  validationErrors?: Record<string, string> | null;
}
