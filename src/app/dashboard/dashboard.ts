import { Component, inject, signal } from '@angular/core';
import { Missieservice } from '../gemeenschappelijk/missieservice';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private missieService = inject(Missieservice);
  missies = this.missieService.storagemissies;


  zijnErMissiesMetStatus(status: string): boolean {
    for (const missie of this.missies) {
      if (missie.status == status) {
        return true;
      }
    }
    return false;
  }
  aantalMissies(status:string) :number {
    return this.missies.filter (missie => missie.status===status).length;
  }
  test = "";
  muisenteractie(){
    this.test = ".";
  }
  muisleaveactie(){this.test=""}
}
