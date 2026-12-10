import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { Missie } from '../gemeenschappelijk/missie';
import { StatusOptie } from '../gemeenschappelijk/status-optie';



@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-statuswijzigen',
  styleUrl: './statuswijzigen.css',
  templateUrl: './statuswijzigen.html',
})
export class Statuswijzigen {
  dubbelgebruikboodschap ="";
  private missieService = inject(Missieservice);
  bekomenMissie: Missie | Missie = {
    id: 999,
    naam: 'onbekend',
    drone: 'onbekend',
    locatie: 'onbekend',
    status: 'onbekend',
    prioriteit: Number(99),
    aanmaakMissie: new Date('9999-12-07T10:00:00'),
    startMissie: new Date('9999-12-07T10:00:00'),
    stopMissie: new Date('9999-12-07T10:00:00')
  };
    alleMissies = this.missieService.laadmissies();
    
 omgaanMetStatus() {
  const nieuweStatus = this.statusForm.value.status;

  if (!this.bekomenMissie || !nieuweStatus) {
    return;
  }

  this.dubbelgebruikboodschap = '';

  if (nieuweStatus === 'bezig') {
    const alleMissies = this.missieService.laadmissies();
    const alActieveDroneMissie = alleMissies.find(
      (missie) =>
        missie.id !== this.bekomenMissie.id &&
        missie.status === 'bezig' &&
        missie.drone === this.bekomenMissie.drone
    );

    const alIncidentrijkeDroneMissie = alleMissies.find(
      (missie) =>
        missie.id !== this.bekomenMissie.id &&
        missie.status === 'incidentonderzoek' &&
        missie.drone === this.bekomenMissie.drone
    );

    if (alActieveDroneMissie || alIncidentrijkeDroneMissie) {
      this.dubbelgebruikboodschap = '🚫drone is al in gebruik! status blijft ongewijzigd.';
      return;
    }
  }

  this.bekomenMissie.status = nieuweStatus;
  this.missieService.updateStatus(this.bekomenMissie.id, nieuweStatus);
  this.statusForm.controls.status.reset(null);
}

  statusForm = new FormGroup({
    id: new FormControl('', [Validators.required, Validators.min(0), Validators.max(this.missieService.getLengte() - 1)]),
    status: new FormControl<string | null>(null, Validators.required)

  })
statusOpties: StatusOptie[] = [];
  //
  verandering() {
    this.dubbelgebruikboodschap='';
  const id = Number(this.statusForm.value.id ?? 0);
  this.bekomenMissie = this.missieService.geefMissieMetId(id);

  if (!this.bekomenMissie) {
    this.statusOpties = [];
    return;
  }

  switch (this.bekomenMissie.status) {
    case 'afgehandeld':
      this.statusOpties = [];
      break;

    case 'bezig':
      this.statusOpties = [
        { waarde: 'afgehandeld', label: 'Afgehandeld' }
      ];
      break;

    case 'uitgesteld':
      this.statusOpties = [
        { waarde: 'bezig', label: 'Bezig' }
      ];
      break;

    case 'onbehandeld':
      this.statusOpties = [
        { waarde: 'bezig', label: 'Bezig' },
        { waarde: 'uitgesteld', label: 'Uitgesteld' }
      ];
      break;

      case 'incidentonderzoek':
      this.statusOpties = [
        { waarde: 'afgehandeld', label: 'Afgehandeld' }
      
      ];
      break;

    default:
      this.statusOpties = [];
      break;
  }
}



/*statusOpties: StatusOptie[] = [
  // { waarde: 'onbehandeld', label: 'Onbehandeld' },
  { waarde: 'bezig', label: 'Bezig' },
  { waarde: 'afgehandeld', label: 'Afgehandeld' },
  { waarde: 'uitgesteld', label: 'Uitgesteld' }
];*/

}
