import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CadastroPessoaService {
  private storageKey = 'pessoas';

  constructor(private http: HttpClient) {}

  cadastrarPessoa(pessoa: { nome: string; email: string; telefone: string }) {
    const pessoas = this.listarPessoasSync();
    pessoas.push({ ...pessoa });
    localStorage.setItem(this.storageKey, JSON.stringify(pessoas));
  }

  listarPessoasSync() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  async listarPessoas() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      return JSON.parse(data);
    } else {
      const pessoas = await firstValueFrom(this.http.get<any[]>('/assets/pessoas.json'));
      localStorage.setItem(this.storageKey, JSON.stringify(pessoas));
      return pessoas;
    }
  }
}
