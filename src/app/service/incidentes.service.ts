import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class IncidentesService {
  private storageKey = 'incidentes';

  constructor(private http: HttpClient) {}

  async listarIncidentes() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      return JSON.parse(data);
    } else {
      const incidentes = await firstValueFrom(this.http.get<any[]>('/assets/incidentes.json'));
      localStorage.setItem(this.storageKey, JSON.stringify(incidentes));
      return incidentes;
    }
  }

  cadastrarIncidente(incidente: { titulo: string; descricao: string }) {
    const incidentes = this.listarIncidentesSync();
  const novoId = incidentes.length > 0 ? Math.max(...incidentes.map((i: any) => i.id)) + 1 : 1;
    incidentes.push({ id: novoId, ...incidente });
    localStorage.setItem(this.storageKey, JSON.stringify(incidentes));
  }

  listarIncidentesSync() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
}
