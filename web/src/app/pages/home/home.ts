import { Component, inject } from '@angular/core';
import { ProfileService } from '../../services/profile-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile = inject(ProfileService).profile;
}
