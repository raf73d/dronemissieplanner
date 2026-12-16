import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { Missie } from '../gemeenschappelijk/missie';
import { Dronespecificaties } from '../dronespecificaties/dronespecificaties';
import { Droneservice } from '../gemeenschappelijk/droneservice';
import { StorageExportService } from '../gemeenschappelijk/storage-export-service';
import { Filterfunctie } from '../filterfunctie/filterfunctie';

@Component({
  imports: [Filterfunctie],
  selector: 'app-filebehandeling',
  styleUrl: './filebehandeling.css',
  templateUrl: './filebehandeling.html',
})
export class Filebehandeling {
  storageexportservice = inject(StorageExportService)
storagenaarfile() {
  this.storageexportservice.exportLocalStorageToJson();
}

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
 const missieGevondenstatusBezig = this.missieService.storagemissies.find(missie => missie.status === 'bezig');
 const missieGevondenstatusOnbehandeld = this.missieService.storagemissies.find(missie => missie.status==='onbehandeld');
 if (missieGevondenstatusBezig || missieGevondenstatusOnbehandeld) {
  return true;
 }
 return false;
}
}
