import { Component, inject } from '@angular/core';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';
@Component({
  imports: [],
  selector: 'app-missiesoverzicht',
  styleUrl: './missiesoverzicht.css',
  templateUrl: './missiesoverzicht.html',
})
export class Missiesoverzicht {
  private missieService = inject(Missieservice);
  missies = this.missieService.storagemissies;
}
