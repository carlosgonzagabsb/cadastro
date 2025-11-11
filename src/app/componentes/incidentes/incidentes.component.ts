import { Component } from '@angular/core';
import { IncidentesService } from '../../service/incidentes.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-incidentes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './incidentes.component.html',
  styleUrls: ['./incidentes.component.scss']
  })
 
export class IncidentesComponent {
  incidentes: any[] = [];

  constructor(private incidentesService: IncidentesService) {}

  async ngOnInit() {
    this.incidentes = await this.incidentesService.listarIncidentes();
  }
}