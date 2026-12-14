export interface PrioriteitsOptie {
    waarde: 1 | 2 | 3 | 4 | 5;
  label: string;
}

 export const PRIORITEITSOPTIE: PrioriteitsOptie[] = [
    { waarde: 1, label: 'één' },
    { waarde: 2, label: 'twee' },
    { waarde: 3, label: 'drie' },
    { waarde: 4, label: 'vier' },
    { waarde: 5, label: 'vijf' },
  ];
