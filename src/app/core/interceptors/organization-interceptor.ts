import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { OrganizationService } from '../services/organization';

export const organizationInterceptor: HttpInterceptorFn = (req, next) => {
  const organizationService = inject(OrganizationService);
  const organizationKey = organizationService.currentOrganizationKey();

  const authReq = req.clone({
    setHeaders: {
      organization: organizationKey,
    },
  });

  return next(authReq);
};
