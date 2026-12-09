import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Missieservice } from './gemeenschappelijk/missieservice';

@Component({
  imports: [RouterOutlet, RouterLink, Dashboard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {


  protected readonly title = signal('dronemissieplanner');
  muisovergezweefd1 = false;
  muisovergezweefd2 = false;
  muisovergezweefd3 = false;
  muisovergezweefd4 = false;
  muisovergezweefd5 = false;
  muisovergezweefd6 = false;
  muisovergezweefd7=false;
}
