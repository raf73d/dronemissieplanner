import { Service } from '@angular/core';
//gemini heeft dit gemaakt voor mij
@Service()
export class StorageExportService {
    exportLocalStorageToJson(fileName = 'local-storage.json'): void {
    const data: Record<string, unknown> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      const rawValue = localStorage.getItem(key);
      if (rawValue === null) continue;

      // Probeer JSON-strings te parsen zodat ze netjes genest in het bestand komen
      try {
        data[key] = JSON.parse(rawValue);
      } catch {
        data[key] = rawValue;
      }
    }

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();

    // Ruim de tijdelijke object-URL weer op
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
