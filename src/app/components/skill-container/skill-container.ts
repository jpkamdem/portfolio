import { Component, input } from '@angular/core';
import { Skill } from '../../types';
import { SkillItem } from '../skill-item/skill-item';

@Component({
  imports: [SkillItem],
  selector: 'app-skill-container',
  styleUrl: './skill-container.css',
  templateUrl: './skill-container.html',
})
export class SkillContainer {
  readonly title = input.required<string>();
  readonly skills = input.required<Skill[]>();
}
