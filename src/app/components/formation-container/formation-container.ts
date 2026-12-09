import { Component, input } from '@angular/core';
import { Formation } from '../../types';
import { FormationItem } from '../formation-item/formation-item';

@Component({
  imports: [FormationItem],
  selector: 'app-formation-container',
  styleUrl: './formation-container.css',
  templateUrl: './formation-container.html',
})
export class FormationContainer {
  readonly formations = input.required<Formation[]>();
}
