import { Component } from '@angular/core';
import { IncidentesService } from '../../service/incidentes.service';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro-incidente',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro-incidente.component.html',
  styleUrls: ['./cadastro-incidente.component.scss']
})
export class CadastroIncidenteComponent {
  form: FormGroup;
  sucesso = '';

  constructor(private incidentesService: IncidentesService, private fb: FormBuilder) {
    this.form = this.fb.group({
      titulo: ['', Validators.required],
      descricao: ['', Validators.required]
    });
  }

  cadastrar() {
    if (this.form.valid) {
      this.incidentesService.cadastrarIncidente(this.form.value);
      this.sucesso = 'Incidente cadastrado com sucesso!';
      this.form.reset();
    }
  }
}
