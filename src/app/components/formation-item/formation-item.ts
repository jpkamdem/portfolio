import { Component, computed, input } from '@angular/core';
import { Skill } from '../../types';
import { SkillItem } from '../skill-item/skill-item';

@Component({
  imports: [SkillItem],
  selector: 'app-formation-item',
  styleUrl: './formation-item.css',
  templateUrl: './formation-item.html',
})
export class FormationItem {
  readonly title = input.required<string>();
  readonly school = input.required<string>();
  readonly location = input.required<string>();
  readonly startDate = input.required<string>();
  readonly endDate = input.required<string>();
  readonly image = input.required<string>();
  readonly upcoming = input(false);
  readonly skills = input<Skill[]>([]);

  protected readonly period = computed(() =>
    this.upcoming()
      ? `Rentrée en ${this.startDate()} · diplôme prévu en ${this.endDate()}`
      : `${this.startDate()} - ${this.endDate()}`,
  );
}
