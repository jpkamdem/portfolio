import { Service } from '@angular/core';

@Service()
export class PortfolioDataService {
  private readonly email = 'jpkamdem@proton.me';

  getEmail() {
    return this.email;
  }
}
