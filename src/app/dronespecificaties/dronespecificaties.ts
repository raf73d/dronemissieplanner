import { Component, inject } from '@angular/core';
import { Droneservice } from '../gemeenschappelijk/droneservice';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DroneOptie } from '../gemeenschappelijk/drone-optie';
import { DroneSpecificaties } from '../gemeenschappelijk/drone-specificaties';
import { Missieservice } from '../gemeenschappelijk/missieservice';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-dronespecificaties',
  styleUrl: './dronespecificaties.css',
  templateUrl: './dronespecificaties.html',
})
export class Dronespecificaties {
duurtijdformweg() {
this.zichtbaarheid = false;
}
   boodschapcleardrones='';
  batterijboodschap='';
  missieservice = inject(Missieservice);
  droneservice = inject(Droneservice);
  zichtbaarheid = false;
  bekomendrone: DroneSpecificaties | undefined;

  //dronelijst = this.droneservice.laadDroneLijst()
  omgaanMetDroneAanpassing() {
    this.batterijboodschap ='';
    this.selectiezichtbaarheid = false;
    this.zichtbaarheid = true;
    this.bekomendrone = this.droneservice.laadDroneLijst().find(drone => drone.naam === this.droneForm.value.drone);
    if (this.bekomendrone?.duurtijd_batterij == null){
        this.boodschapcleardrones ='🔃 herlaad pagina in browser om beginspecificaties drones binnen te laden'
    }
  }

  droneForm = new FormGroup({
    drone: new FormControl<string | null>(null, Validators.required),
  })

  droneOpties: DroneOptie[] = [
    { waarde: 'drone1', label: 'drone1' },
    { waarde: 'drone2', label: 'drone2' },
    { waarde: 'drone3', label: 'drone3' },
    { waarde: 'drone4', label: 'drone4' },
    { waarde: 'drone5', label: 'drone5' },
    { waarde: 'drone6', label: 'drone6' },
    { waarde: 'drone7', label: 'drone7' },
  ]

 selectiezichtbaarheid = false;

  duurtijdaannpassen() {
  this.batterijboodschap='';
  this.selectiezichtbaarheid = true;
}

duurtijdForm =  new FormGroup({
    duurtijd: new FormControl<number | null>(null, Validators.required),
  })


 omgaanMetAanpassingDuurtijd(): void {

  this.batterijboodschap = '';
  const geselecteerdeDrone = this.droneForm.controls.drone?.value;
  const nieuweDuurtijd = Number(this.duurtijdForm.controls.duurtijd?.value);
  const gevondenmissie = this.missieservice.storagemissies.find(missie => missie.drone === geselecteerdeDrone && (missie.status === 'bezig' || missie.status === 'incidentonderzoek'));
   if (gevondenmissie) {
     this.batterijboodschap = '🚫batterij is niet beschikbaar. Duurtijd blijft ongewijzigd.';
    return;
   }
  if (!geselecteerdeDrone || Number.isNaN(nieuweDuurtijd)) {
    return;
  }

  const gevondenDrone = this.droneservice
    .laadDroneLijst()
    .find((drone) => drone.naam === geselecteerdeDrone);

  if (!gevondenDrone) {
    return;
  }

  gevondenDrone.duurtijd_batterij = nieuweDuurtijd;
  this.bekomendrone = gevondenDrone;
  this.droneservice.pasDuurtijdAanVanDrone(this.bekomendrone.naam, nieuweDuurtijd)
  this.selectiezichtbaarheid = false;
}

  checkknop() :boolean{
   if (this.boodschapcleardrones ==='🔃 herlaad pagina in browser om beginspecificaties drones binnen te laden')
    return true
  else return false;
    
  }
}
