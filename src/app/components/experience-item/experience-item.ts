import { Component, input } from '@angular/core';
import { Skill } from '../../types';
import { SkillItem } from '../skill-item/skill-item';

@Component({
  imports: [SkillItem],
  selector: 'app-experience-item',
  styleUrl: './experience-item.css',
  templateUrl: './experience-item.html',
})
export class ExperienceItem {
  readonly title = input.required<string>();
  readonly role = input.required<string>();
  readonly startDate = input.required<string>();
  readonly endDate = input.required<string>();
  readonly tasks = input<string[]>([]);
  readonly skills = input<Skill[]>([]);
}
