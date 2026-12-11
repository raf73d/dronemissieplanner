import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Missieservice } from '../gemeenschappelijk/missieservice';
import { DatePipe, NgStyle } from '@angular/common';
import { Missie } from '../gemeenschappelijk/missie';
import { interval } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [DatePipe, NgStyle],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit{
  private readonly destroyRef = inject(DestroyRef);

  // 5 minuten = 5 * 60 * 1000 = 600.000 ms
  private readonly reloadIntervalMs = 5 * 60 * 1000;
 
bepaalAchterGrondKleur(missie : Missie) : string{
  const verstrekenTijd = this.missieService.geefVerstrekenTijdMissieMetStatusBezig(missie.id);
  if (verstrekenTijd >= this.missieService.geefbatterijduurinms(missie.id) * 3 / 4) {
    return '#e03644'; // 3 op 4
  }
  if (verstrekenTijd >= this.missieService.geefbatterijduurinms(missie.id) * 1/2) {
    return '#fff3cd'; // 1 op 2
  }
   if (verstrekenTijd >= this.missieService.geefbatterijduurinms(missie.id) * 1 / 4) {
    return '#c1c1c2'; // 1 op 4
  }
  return '#07f78b'; // normaal
}
  ngOnInit(): void {
   // this.missieService.pasMissiesAanMetOverschredenTijdsduur(3600000);
      this.missieService.pasMissieAanMetOverschredenTijdsduurLimiettijdvanDrone();
    interval(this.reloadIntervalMs)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        window.location.reload();
      });
  }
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

  berekenTijdsduur(start: Date | string, einde: Date | string): string {
  const startMs = new Date(start).getTime();
  const eindeMs = new Date(einde).getTime();

  if (Number.isNaN(startMs) || Number.isNaN(eindeMs)) {
    return 'Ongeldige datum';
  }

  const verschilMs = Math.max(0, eindeMs - startMs);

  const totaalSeconden = Math.floor(verschilMs / 1000);
  const dagen = Math.floor(totaalSeconden / 86400);
  const uren = Math.floor((totaalSeconden % 86400) / 3600);
  const minuten = Math.floor((totaalSeconden % 3600) / 60);
  const seconden = totaalSeconden % 60;

  return `${dagen}d ${uren}u ${minuten}m ${seconden}s`;
}
}
