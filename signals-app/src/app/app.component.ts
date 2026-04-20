import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TypesOfsignalsComponent } from './app/types-ofsignals/types-ofsignals.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TypesOfsignalsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'signals-app';
  count = signal(0);

  increment() {
    this.count.update(value => value + 1);
  }
}
