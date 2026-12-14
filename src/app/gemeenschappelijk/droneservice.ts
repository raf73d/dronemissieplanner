import { Service } from '@angular/core';
import { DroneSpecificaties, INITIELE_DRONES } from './drone-specificaties';
const STORAGE_KEY = 'dronelijst';

@Service()
export class Droneservice {

    constructor() {
    this.initialiseerLijst();
  }
    initialiseerLijst() {
       const opgeslagen = localStorage.getItem(STORAGE_KEY);

      if (opgeslagen === null) {
        // Storage is nog leeg voor deze key -> initiële lijst opslaan
        this.bewaardeLijstDrones = INITIELE_DRONES;
        this.bewaarDroneLijst(); 
    }}

    laadDroneLijst(): DroneSpecificaties[] {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return [];
        }

        try {
            return JSON.parse(raw) as DroneSpecificaties[];
        } catch {
            return [];
        }
    }

    bewaardeLijstDrones: DroneSpecificaties[] = this.laadDroneLijst();

    geefDroneMetNaam(invulnaam: string): DroneSpecificaties | undefined {
        return this.bewaardeLijstDrones.find(drone => drone.naam === invulnaam);
    }

    pasDuurtijdAanVanDrone(invulnaam: string, invulduurtijd: number): boolean {
        const gezochteDrone = this.geefDroneMetNaam(invulnaam);
        if (!gezochteDrone) {
            return false;
        }

        gezochteDrone.duurtijd_batterij = invulduurtijd;
        this.bewaarDroneLijst();
        return true;
    }

    private bewaarDroneLijst(): void {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.bewaardeLijstDrones));
        } catch (error) {
            console.error('Kon drone-lijst niet opslaan in localStorage:', error);
        }
    }

    clearAlles(){
    localStorage.removeItem(STORAGE_KEY);

  }
}
