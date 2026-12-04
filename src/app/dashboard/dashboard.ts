import { Component, inject } from '@angular/core';
import { Missieservice } from '../missieservice';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private missieService = inject(Missieservice);
  missies = this.missieService.storagemissies;
  
 
  zijnErMissiesMetStatus (status:string) : boolean{
    for (const missie of this.missies){
      if (missie.status == status) {
        return true;
      }
    } 
    return false;
  }

}
