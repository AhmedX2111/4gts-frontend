import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { OrganizationService } from './core/services/organization';
import { OrganizationKey } from './shared/models/organization.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly organizationService = inject(OrganizationService);

  protected onOrganizationChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.organizationService.setOrganization(select.value as OrganizationKey);
  }
}
