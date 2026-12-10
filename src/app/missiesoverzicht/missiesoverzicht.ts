import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Missie } from '../gemeenschappelijk/missie';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-missiesoverzicht',
  styleUrl: './missiesoverzicht.css',
  templateUrl: './missiesoverzicht.html',
})
export class Missiesoverzicht implements OnInit{
  constructor(private cdr: ChangeDetectorRef) {}
  private missieService = inject(Missieservice);
 // missies = this.missieService.storagemissies;
  missies: Missie[] = [];
  ngOnInit(): void {
    this.missies = this.missieService.laadmissies();
    this.missieService.pasMissiesAanMetOverschredenTijdsduur(3600000);
  }
  clearactivatie() {
   this.missieService.clearAlles();
   this.missieService.storagemissies = [];
   this.missies = [];
  this.cdr.detectChanges();
}
}
