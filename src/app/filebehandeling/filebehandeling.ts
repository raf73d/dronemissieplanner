import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { Missie } from '../gemeenschappelijk/missie';
import { Dronespecificaties } from '../dronespecificaties/dronespecificaties';
import { Droneservice } from '../gemeenschappelijk/droneservice';

@Component({
  imports: [],
  selector: 'app-filebehandeling',
  styleUrl: './filebehandeling.css',
  templateUrl: './filebehandeling.html',
})
export class Filebehandeling {

  boodschapcleardrones = '';
  constructor(private cdr: ChangeDetectorRef) {}
  missies: Missie[] = [];
  missieService = inject(Missieservice);
  droneService = inject(Droneservice);
  clearactivatie(wat:string) {
    if (wat === 'missies') {
   this.missieService.clearAlles();
   this.missieService.storagemissies = [];
   this.missies = []; }
    if (wat === 'drones') {
      this.droneService.clearAlles();
     this.boodschapcleardrones = '🔃 herlaad pagina in browser om beginspecificaties drones binnen te laden'
    }
  this.cdr.detectChanges();
}

checkknop() : boolean{
 const missieGevonden = this.missieService.storagemissies.find(missie => missie.status === 'bezig');
 if (missieGevonden) {
  return true;
 }
 return false;
}
}
