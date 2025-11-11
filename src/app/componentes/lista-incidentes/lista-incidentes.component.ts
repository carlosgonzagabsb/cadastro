import { Component, OnInit } from '@angular/core';
import { IncidentesService } from '../../service/incidentes.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-incidentes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-incidentes.component.html',
  styleUrls: ['./lista-incidentes.component.scss']
})
export class ListaIncidentesComponent implements OnInit {
  incidentes: any[] = [];

  constructor(private incidentesService: IncidentesService) {}

  async ngOnInit() {
    this.incidentes = await this.incidentesService.listarIncidentes();
  }
}
