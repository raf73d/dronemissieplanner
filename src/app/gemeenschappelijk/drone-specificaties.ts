export interface DroneSpecificaties {
    naam : 'drone1' | 'drone2' | 'drone3' | 'drone4' | 'drone5' | 'drone6' | 'drone7';
    duurtijd_batterij : number;
    actief : boolean;
}

export const INITIELE_DRONES: DroneSpecificaties[] = [
  { naam: 'drone1', duurtijd_batterij: 5 , actief: true},
  { naam: 'drone2', duurtijd_batterij: 15 , actief: true},
  { naam: 'drone3', duurtijd_batterij: 20 , actief: true},
  { naam: 'drone4', duurtijd_batterij: 30 , actief: true},
  { naam: 'drone5', duurtijd_batterij: 50 , actief: true},
  { naam: 'drone6', duurtijd_batterij: 60 , actief: true},
  { naam: 'drone7', duurtijd_batterij: 80 , actief: true},
  
];


