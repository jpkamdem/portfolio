import { Component, input } from '@angular/core';
import { Project } from '../../types';
import { ProjectItem } from '../project-item/project-item';

@Component({
  imports: [ProjectItem],
  selector: 'app-project-container',
  styleUrl: './project-container.css',
  templateUrl: './project-container.html',
})
export class ProjectContainer {
  readonly projects = input.required<Project[]>();
}
