

import { LoginComponent } from './componentes/login/login.component';
import { CadastroPessoaComponent } from './componentes/cadastro-pessoa/cadastro-pessoa.component';
import { IncidentesComponent } from './componentes/incidentes/incidentes.component';
import { HomeComponent } from './componentes/home/home.component';
import { Routes } from '@angular/router';

import { ListaPessoasComponent } from './componentes/lista-pessoas/lista-pessoas.component';
import { ListaIncidentesComponent } from './componentes/lista-incidentes/lista-incidentes.component';
import { CadastroIncidenteComponent } from './componentes/cadastro-incidente/cadastro-incidente.component';

export const routes: Routes = [
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
	{ path: 'login', component: LoginComponent },
	{ path: 'home', component: HomeComponent },
	{ path: 'consulta-pessoas', component: ListaPessoasComponent },
	{ path: 'cadastro-pessoa', component: CadastroPessoaComponent },
	{ path: 'lista-incidentes', component: ListaIncidentesComponent },
	{ path: 'cadastro-incidente', component: CadastroIncidenteComponent },
	{ path: 'incidentes', component: IncidentesComponent }
];
