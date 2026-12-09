import { Component, inject } from '@angular/core';
import { Droneservice } from '../gemeenschappelijk/droneservice';

@Component({
  imports: [],
  selector: 'app-dronespecificaties',
  styleUrl: './dronespecificaties.css',
  templateUrl: './dronespecificaties.html',
})
export class Dronespecificaties {
  droneservice = inject(Droneservice)
}
