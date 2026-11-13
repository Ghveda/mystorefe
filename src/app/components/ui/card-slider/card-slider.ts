import { Component, ElementRef, Input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';

export interface SliderItem {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  link: string;
}

@Component({
  imports: [RouterLink, NzButtonModule],
  selector: 'app-card-slider',
  host: { class: 'block' },
  styleUrl: './card-slider.css',
  templateUrl: './card-slider.html',
})
export class CardSlider {
  private readonly track = viewChild<ElementRef<HTMLDivElement>>('track');

  @Input() title = '';
  @Input() items: SliderItem[] = [];
  @Input() imageFit: 'contain' | 'cover' = 'cover';

  scrollItems(direction: -1 | 1): void {
    this.track()?.nativeElement.scrollBy({
      left: direction * 360,
      behavior: 'smooth',
    });
  }
}
