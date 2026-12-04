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
    missies : Missie[] =[];
    storagemissies : Missie[] = this.laadmissies();


  voegMissieToe(nieuweMissie:Missie){
    this.missies.push(nieuweMissie)
  }

  geefMissieMetId (id:number): Missie{
    return this.missies[id]

  }



  private bewaarMissies(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.missies));
  }

  voegMissieToeInStorage(nieuweMissie: Missie): void {
    this.missies.push(nieuweMissie);
    this.bewaarMissies();
  }
}
