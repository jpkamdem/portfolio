import { Service, signal } from '@angular/core';

@Service()
export class PortfolioDataService {
  readonly email = 'jpkamdem@proton.me';

  getEmail() {
    return this.email;
  }
}
