import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';

interface PrioriteitsOptie {
  waarde: 1 | 2 | 3 | 4 | 5;
  label: string;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nieuwemissietoevoegen',
  styleUrl: './nieuwemissietoevoegen.css',
  templateUrl: './nieuwemissietoevoegen.html',
})
export class Nieuwemissietoevoegen {
  private missieService = inject(Missieservice);
  nummertoegevoegd : number = 0;
  missieForm = new FormGroup({
    naam:new FormControl('', Validators.required),
    locatie:new FormControl('', Validators.required),
   // prioriteit:new FormControl('', [Validators.required, Validators.pattern('^[1-5]$')]),
     prioriteit: new FormControl<number | null>(null, Validators.required)
  })
  //status: new FormControl<string | null>(null, Validators.required)
 // missies: Missie[] = [];
  omgaanMetToevoeging(){
    if (this.missieForm.valid) {
      const hoogsteId =this.missieService.storagemissies.length;
  this.nummertoegevoegd += 1;
 const nieuweMissie: Missie = {
   id: hoogsteId,
   naam: this.missieForm.value.naam ?? '',
   locatie: this.missieForm.value.locatie ?? '',
   status: 'onbehandeld',
   prioriteit: Number(this.missieForm.value.prioriteit ?? 5),
   drone: '',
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
}


function newDate(now: () => number): Date {
  throw new Error('Function not implemented.');
}

