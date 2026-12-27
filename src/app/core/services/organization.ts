import { Injectable, computed, signal } from '@angular/core';
import {
  ORGANIZATIONS,
  OrganizationInfo,
  OrganizationKey,
} from '../../shared/models/organization.model';

const STORAGE_KEY = 'mnp_organization';

@Injectable({
  providedIn: 'root',
})
export class OrganizationService {
  readonly organizations: readonly OrganizationInfo[] = ORGANIZATIONS;

  private readonly selectedKey = signal<OrganizationKey>(this.loadInitialOrganization());

  readonly currentOrganizationKey = this.selectedKey.asReadonly();

  readonly currentOrganization = computed<OrganizationInfo>(
    () => this.organizations.find((org) => org.key === this.selectedKey()) ?? this.organizations[0]
  );

  setOrganization(key: OrganizationKey): void {
    this.selectedKey.set(key);
    try {
      localStorage.setItem(STORAGE_KEY, key);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private loadInitialOrganization(): OrganizationKey {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'vodafone' || saved === 'orange' || saved === 'etisalat') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'vodafone';
  }
}
