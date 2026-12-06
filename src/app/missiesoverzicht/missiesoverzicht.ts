import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';
@Component({
  imports: [],
  selector: 'app-missiesoverzicht',
  styleUrl: './missiesoverzicht.css',
  templateUrl: './missiesoverzicht.html',
})
export class Missiesoverzicht implements OnInit{
  private missieService = inject(Missieservice);
 // missies = this.missieService.storagemissies;
  missies: Missie[] = [];
  ngOnInit(): void {
    this.missies = this.missieService.laadmissies();
  }
  clearactivatie() {
   this.missieService.clearAlles();
   this.missieService.storagemissies = [];
}
}
