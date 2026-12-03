import { Injectable } from "@angular/core";
import { Missie } from "./missie";

@Injectable({
  providedIn: 'root',
})


export class Missieservice {
    missies : Missie[] =[];


  voegMissieToe(nieuweMissie:Missie){
    this.missies.push(nieuweMissie)
  }
}
