import { Component } from '@angular/core';
import { ActionButton } from '../../../components/ui/action-button/action-button';

@Component({
  imports: [ActionButton],
  selector: 'app-hero',
  host: { class: 'block' },
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {}
