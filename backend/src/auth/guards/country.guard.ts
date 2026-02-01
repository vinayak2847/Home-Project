import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { COUNTRY_KEY } from '../decorators/country.decorator';

@Injectable()
export class CountryGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiresCountryFilter = this.reflector.getAllAndOverride<boolean>(COUNTRY_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiresCountryFilter) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    
    // Admin can access all countries
    if (user.role === 'admin') {
      return true;
    }

    // Managers and Members can only access their own country
    // This will be enforced in the service layer
    return true;
  }
}
