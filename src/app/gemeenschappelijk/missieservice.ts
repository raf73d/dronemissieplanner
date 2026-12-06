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



  private bewaarMissies(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.storagemissies));
  }

  voegMissieToeInStorage(nieuweMissie: Missie): void {
    this.storagemissies.push(nieuweMissie)
    this.bewaarMissies();
  }

  updateStatus(id: number, status: string) {
    const juisteMissie = this.storagemissies.find((missie) =>missie.id === id)
    if (juisteMissie) juisteMissie.status = status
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
