import { Component, computed, input } from '@angular/core';
import { Skill } from '../../types';
import { SkillItem } from '../skill-item/skill-item';

@Component({
  imports: [SkillItem],
  selector: 'app-project-item',
  styleUrl: './project-item.css',
  templateUrl: './project-item.html',
})
export class ProjectItem {
  readonly title = input.required<string>();
  readonly startDate = input.required<string>();
  readonly endDate = input<string>();
  readonly description = input.required<string>();
  readonly image = input.required<string>();
  readonly tasks = input<string[]>([])
  readonly skills = input<Skill[]>([]);

  protected readonly period = computed(() =>
    this.endDate() ? `${this.startDate()} - ${this.endDate()}` : `${this.startDate()}`,
  );
}
