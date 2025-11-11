import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class IncidentesService {
  gerarIncidentes(qtd: number) {
    const incidentes = [];
    for (let i = 1; i <= qtd; i++) {
      incidentes.push({ id: i, titulo: `Incidente ${i}`, descricao: `Descrição do incidente ${i}` });
    }
    return incidentes;
  }
}
