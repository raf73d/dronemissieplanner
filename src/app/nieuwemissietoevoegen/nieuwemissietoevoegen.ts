import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nieuwemissietoevoegen',
  styleUrl: './nieuwemissietoevoegen.css',
  templateUrl: './nieuwemissietoevoegen.html',
})
export class Nieuwemissietoevoegen {
  nummertoegevoegd : number = 0;
  missieForm = new FormGroup({
    naam:new FormControl('', Validators.required),
    locatie:new FormControl('', Validators.required),
    prioriteit:new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
  })

  omgaanMetToevoeging(){
  this.nummertoegevoegd += 1;
  };
}
