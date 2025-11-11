import { Component } from '@angular/core';
import { LoginService } from '../../service/login.service';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
 
export class LoginComponent {
  form: FormGroup;
  erro = '';

  constructor(private loginService: LoginService, private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email: ['admin@pessoal.com', [Validators.required, Validators.email]],
      senha: ['123456', Validators.required]
    });
  }

  autenticar() {
    const { email, senha } = this.form.value;
    if (!this.loginService.autenticar(email, senha)) {
      this.erro = 'Email ou senha inválidos.';
    } else {
      this.erro = '';
      this.router.navigate(['/home']);
    }
  }
}
