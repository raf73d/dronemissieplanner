import { Injectable } from "@angular/core";
import { Missie } from "./missie";
const STORAGE_KEY = 'missies';

@Injectable({
  providedIn: 'root',
})



export class Missieservice {
  laadmissies(): Missie[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Missie[];
    } catch {
      return [];
    }
  }
   // missies : Missie[] =[];
    storagemissies : Missie[] = this.laadmissies();

  /*voegMissieToe(nieuweMissie:Missie){
    this.missies.push(nieuweMissie)
  }*/

  geefMissieMetId (id:number): Missie{
    return this.storagemissies[id] 

  } 

  private geefMissiesMetStatusBezig(): Missie[]{
    return this.storagemissies.filter(missie => missie.status === 'bezig');
  }
  
  private geefMissieMetStatusBezigEnTijdsduurOverschreden (limietTijd : number) : Missie[]{
    const nu = Date.now();
    return this.geefMissiesMetStatusBezig()
    .filter(missie => {const startdatum = missie.startMissie;
                       const startMs =
                                    startdatum instanceof Date
                                     ? startdatum.getTime()
                                     : Date.parse(startdatum);
           return !Number.isNaN(startMs) && nu - startMs > limietTijd;                          
    });
  }

  geefVerstrekenTijdMissieMetStatusBezig(id: number): number {
  const missie = this.geefMissiesMetStatusBezig().find((m) => m.id === id);
  if (!missie || !missie.startMissie) {
    return 0;
  }

  const startMs =
    missie.startMissie instanceof Date
      ? missie.startMissie.getTime()
      : Date.parse(missie.startMissie);

  if (Number.isNaN(startMs)) {
    return 0;
  }

  return Math.max(0, Date.now() - startMs);
}

  pasMissiesAanMetOverschredenTijdsduur (limietTijd: number){
    this.geefMissieMetStatusBezigEnTijdsduurOverschreden(limietTijd)
    .forEach(missie => missie.status = 'incidentonderzoek');
    this.bewaarMissies();
  }


  private bewaarMissies(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.storagemissies));
  }

  voegMissieToeInStorage(nieuweMissie: Missie): void {
    this.storagemissies.push(nieuweMissie)
    this.bewaarMissies();
  }

  updateStatus(id: number, status: string) {
    const juisteMissie = this.storagemissies.find((missie) =>missie.id === id)
    if (juisteMissie) {
      juisteMissie.status = status;
      switch(status){
        case 'bezig' : {
          juisteMissie.startMissie = new Date(Date.now()); break;
        }
        case 'afgehandeld' : {
          juisteMissie.stopMissie = new Date(Date.now()); break;
        }
        default :{break;}
      }
    }
    this.bewaarMissies();
  }

  clearAlles(){
    localStorage.removeItem(STORAGE_KEY);
    this.storagemissies = [];
  }

  getLengte():number{
   return this.storagemissies.length;
  }

}
