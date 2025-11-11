import { Component, OnInit } from '@angular/core';
import { CadastroPessoaService } from '../../service/cadastro-pessoa.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-pessoas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-pessoas.component.html',
  styleUrls: ['./lista-pessoas.component.scss']
})
export class ListaPessoasComponent implements OnInit {
  pessoas: any[] = [];

  constructor(private cadastroService: CadastroPessoaService) {}

  async ngOnInit() {
    this.pessoas = await this.cadastroService.listarPessoas();
  }
}
