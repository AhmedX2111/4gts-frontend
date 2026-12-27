import { Routes } from '@angular/router';
import { CreateRequestComponent } from './features/porting-requests/create-request/create-request';
import { RequestListComponent } from './features/porting-requests/request-list/request-list';

export const routes: Routes = [
  { path: '', redirectTo: 'requests', pathMatch: 'full' },
  { path: 'requests', component: RequestListComponent, title: 'Porting Orders | MNP Portal' },
  { path: 'create', component: CreateRequestComponent, title: 'Create Order | MNP Portal' },
  { path: '**', redirectTo: 'requests' },
];
