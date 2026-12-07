import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { Missie } from '../gemeenschappelijk/missie';

interface StatusOptie {
  waarde: 'onbehandeld' | 'bezig' | 'afgehandeld' | 'uitgesteld';
  label: string;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-statuswijzigen',
  styleUrl: './statuswijzigen.css',
  templateUrl: './statuswijzigen.html',
})
export class Statuswijzigen {
private missieService = inject(Missieservice);
bekomenMissie : Missie | Missie = {
      id: 999,
      naam: 'onbekend',
      drone: 'onbekend',
      locatie: 'onbekend',
      status: 'onbekend',
      prioriteit: Number(99),
      aanmaakMissie:new Date('9999-12-07T10:00:00'),
      startMissie: new Date('9999-12-07T10:00:00'),
      stopMissie:  new Date('9999-12-07T10:00:00')
    };;

  omgaanMetStatus(){
    this.bekomenMissie.status = this.statusForm.value.status ?? "onbekend" ;
    this.missieService.updateStatus(this.bekomenMissie.id, this.bekomenMissie.status);

  }

   statusForm = new FormGroup({
    id:new FormControl('', [Validators.required,Validators.min(0),Validators.max(this.missieService.getLengte()-1)]),
    status: new FormControl<string | null>(null, Validators.required)
    
  })

  //
  verandering(){
    
      this.bekomenMissie = this.missieService.geefMissieMetId(Number(this.statusForm.value.id ?? 0));
    
   
  }

  statusOpties: StatusOptie[] = [
    { waarde: 'onbehandeld', label: 'Onbehandeld' },
    { waarde: 'bezig', label: 'Bezig' },
    { waarde: 'afgehandeld', label: 'Afgehandeld' },
    { waarde: 'uitgesteld', label: 'Uitgesteld' }
  ];
}

