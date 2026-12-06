import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';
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
    prioriteit:new FormControl('', [Validators.required, Validators.pattern('^[1-5]$')]),
  })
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
      prioriteit: Number(this.missieForm.value.prioriteit ?? 5)
    };
   // this.missieService.voegMissieToe(nieuweMissie);
    this.missieService.voegMissieToeInStorage(nieuweMissie);
  this.missieForm.reset();
}
}
}
