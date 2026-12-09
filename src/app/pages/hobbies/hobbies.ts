import { Component, inject } from '@angular/core';
import { HobbyContainer } from '../../components/hobby-container/hobby-container';
import { PageTitle } from '../../components/page-title/page-title';
import { HobbyService } from '../../services/hobby-service';

@Component({
  imports: [PageTitle, HobbyContainer],
  selector: 'app-hobbies',
  styleUrl: './hobbies.css',
  templateUrl: './hobbies.html',
})
export class Hobbies {
  protected readonly groups = inject(HobbyService).getGroups();
}
