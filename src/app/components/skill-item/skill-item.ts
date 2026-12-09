import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skill-item',
  styleUrl: './skill-item.css',
  templateUrl: './skill-item.html',
})
export class SkillItem {
  readonly title = input.required<string>();
  readonly image = input.required<string>();
}
