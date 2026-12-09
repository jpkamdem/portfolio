import { Component, computed, input } from '@angular/core';
import { HobbyRatio } from '../../types';

@Component({
  imports: [],
  selector: 'app-hobby-item',
  styleUrl: './hobby-item.css',
  templateUrl: './hobby-item.html',
})
export class HobbyItem {
  readonly title = input.required<string>();
  readonly image = input.required<string>();
  readonly ratio = input<HobbyRatio>('portrait');

  protected readonly aspectClass = computed(() =>
    this.ratio() === 'square' ? 'aspect-square' : 'aspect-[2/3]',
  );
}
