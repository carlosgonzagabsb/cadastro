import { Component } from '@angular/core';
import { CadastroPessoaService } from '../../service/cadastro-pessoa.service';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


 
@Component({
  selector: 'app-cadastro-pessoa',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro-pessoa.component.html',
  styleUrls: ['./cadastro-pessoa.component.scss']
})
  
export class CadastroPessoaComponent {
  form: FormGroup;
  sucesso = '';

  constructor(private cadastroService: CadastroPessoaService, private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required]
    });
  }

  cadastrar() {
    if (this.form.valid) {
      this.cadastroService.cadastrarPessoa(this.form.value);
      this.sucesso = 'Pessoa cadastrada com sucesso!';
      this.form.reset();
    }
  }
}
