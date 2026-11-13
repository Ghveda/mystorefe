import { Component } from '@angular/core';
import { ActionButton } from '../../../components/ui/action-button/action-button';

@Component({
  imports: [ActionButton],
  selector: 'app-about-store',
  host: { class: 'block' },
  styleUrl: './about-store.css',
  templateUrl: './about-store.html',
})
export class AboutStore {}
