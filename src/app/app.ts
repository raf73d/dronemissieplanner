import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Missieservice } from './gemeenschappelijk/missieservice';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
isOutletEmpty = true;

  //protected readonly title = signal('dronemissieplanner');
  muisovergezweefd1 = false;
  muisovergezweefd2 = false;
  muisovergezweefd3 = false;
  muisovergezweefd4 = false;
  muisovergezweefd5 = false;
  muisovergezweefd6 = false;
  muisovergezweefd7=false;
}
