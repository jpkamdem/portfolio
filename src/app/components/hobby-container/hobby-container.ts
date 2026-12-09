import { Component, input } from '@angular/core';
import { Hobby, HobbyRatio } from '../../types';
import { HobbyItem } from '../hobby-item/hobby-item';

@Component({
  imports: [HobbyItem],
  selector: 'app-hobby-container',
  styleUrl: './hobby-container.css',
  templateUrl: './hobby-container.html',
})
export class HobbyContainer {
  readonly title = input.required<string>();
  readonly hobbies = input.required<Hobby[]>();
  readonly ratio = input<HobbyRatio>('portrait');
}
