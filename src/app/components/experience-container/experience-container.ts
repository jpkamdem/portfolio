import { Component, input } from '@angular/core';
import { Experience } from '../../types';
import { ExperienceItem } from '../experience-item/experience-item';

@Component({
  imports: [ExperienceItem],
  selector: 'app-experience-container',
  styleUrl: './experience-container.css',
  templateUrl: './experience-container.html',
})
export class ExperienceContainer {
  readonly experiences = input.required<Experience[]>();
}
