import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private usuarioPadrao = {
    email: 'admin@pessoal.com',
    senha: '123456'
  };

  autenticar(email: string, senha: string): boolean {
    return email === this.usuarioPadrao.email && senha === this.usuarioPadrao.senha;
  }
}
