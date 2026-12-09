import { Component, inject } from '@angular/core';
import { PageTitle } from '../../components/page-title/page-title';
import { ProfileService } from '../../services/profile-service';

@Component({
  imports: [PageTitle],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  private readonly profileService = inject(ProfileService);
  protected readonly profile = this.profileService.getProfile();
}
