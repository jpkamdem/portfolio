import { Component, inject } from '@angular/core';
import { ProfileService } from '../../services/profile-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private readonly profileService = inject(ProfileService);
  protected readonly profile = this.profileService.getProfile();
}
