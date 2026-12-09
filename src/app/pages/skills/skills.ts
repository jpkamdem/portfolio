import { Component, inject } from '@angular/core';
import { PageTitle } from '../../components/page-title/page-title';
import { SkillContainer } from '../../components/skill-container/skill-container';
import { SkillService } from '../../services/skill-service';

@Component({
  imports: [PageTitle, SkillContainer],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly groups = inject(SkillService).skillGroups;
}
