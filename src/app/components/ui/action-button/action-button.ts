import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  imports: [RouterLink, NzButtonModule],
  selector: 'app-action-button',
  host: { class: 'inline-block' },
  styleUrl: './action-button.css',
  templateUrl: './action-button.html',
})
export class ActionButton {
  @Input() destination = '/';
  @Input() tone: 'light' | 'dark' = 'dark';
}
