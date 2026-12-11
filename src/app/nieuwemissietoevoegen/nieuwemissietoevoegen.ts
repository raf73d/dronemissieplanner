import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { PrioriteitsOptie } from '../gemeenschappelijk/prioriteitsOptie';
import { DroneOptie } from '../gemeenschappelijk/drone-optie';
import { Droneservice } from '../gemeenschappelijk/droneservice';





@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nieuwemissietoevoegen',
  styleUrl: './nieuwemissietoevoegen.css',
  templateUrl: './nieuwemissietoevoegen.html',
})
export class Nieuwemissietoevoegen implements OnInit {
  droneservice = inject(Droneservice);
  ngOnInit(): void {
  if (localStorage.getItem('dronelijst') === null ){
      this.boodschapcleardrones='🔃 herlaad pagina in browser om beginspecificaties drones binnen te laden';
    }
  }
  boodschapcleardrones='';
  private missieService = inject(Missieservice);
  nummertoegevoegd: number = 0;
  missieForm = new FormGroup({
    naam: new FormControl('', Validators.required),
    drone: new FormControl<string | null>(null, Validators.required),
    locatie: new FormControl('', Validators.required),
    // prioriteit:new FormControl('', [Validators.required, Validators.pattern('^[1-5]$')]),
    prioriteit: new FormControl<number | null>(null, Validators.required)
  })
  //status: new FormControl<string | null>(null, Validators.required)
  // missies: Missie[] = [];
  omgaanMetToevoeging() {
    
    if (this.missieForm.valid) {
      const hoogsteId = this.missieService.storagemissies.length;
      this.nummertoegevoegd += 1;
      const nieuweMissie: Missie = {
        id: hoogsteId,
        naam: this.missieForm.value.naam ?? '',
        locatie: this.missieForm.value.locatie ?? '',
        status: 'onbehandeld',
        prioriteit: Number(this.missieForm.value.prioriteit ?? 5),
        drone: this.missieForm.value.drone ?? '',
        aanmaakMissie: new Date(Date.now()),
        startMissie: new Date('9999-12-07T10:00:00'),
        stopMissie: new Date('9999-12-07T10:00:00')
      };

      // this.missieService.voegMissieToe(nieuweMissie);
      this.missieService.voegMissieToeInStorage(nieuweMissie);
      this.missieForm.reset();
    }
  }
  prioriteitsOpties: PrioriteitsOptie[] = [
    { waarde: 1, label: 'één' },
    { waarde: 2, label: 'twee' },
    { waarde: 3, label: 'drie' },
    { waarde: 4, label: 'vier' },
    { waarde: 5, label: 'vijf' },
  ];

  droneOpties: DroneOptie[] = [
    { waarde: 'drone1', label: 'drone1' },
    { waarde: 'drone2', label: 'drone2' },
    { waarde: 'drone3', label: 'drone3' }, 
    { waarde: 'drone4', label: 'drone4' },
    { waarde: 'drone5', label: 'drone5' }, 
    { waarde: 'drone6', label: 'drone6' },
    { waarde: 'drone7', label: 'drone7' },
  ]

  checkknop() : boolean {
    if (this.boodschapcleardrones ==='🔃 herlaad pagina in browser om beginspecificaties drones binnen te laden')
    return true
  else return false;
    
}


}

