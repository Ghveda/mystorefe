import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
  imports: [RouterLink, NzButtonModule, NzInputModule],
  selector: 'app-header',
  host: { class: 'block' },
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
