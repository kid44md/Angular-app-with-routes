import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router, UrlTree } from '@angular/router';

export const authGuardGuard: CanActivateFn = (route, state) => {
return true;
};
