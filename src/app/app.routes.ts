/*
 * ROTAS DO APP (o "mapa de endereços")   |   Responsável: INTEGRANTE A
 * Só o Integrante A mexe neste arquivo. Precisa de uma rota nova? Avise no grupo.
 *
 *   endereço                 tela                         quem desenvolve
 *   /login                   Login                        A
 *   /cadastro                Cadastro                     A
 *   /inicio                  Página inicial               C
 *   /oportunidades           Listagem de oportunidades    B
 *   /oportunidades/:id       Detalhes da oportunidade     B
 *   /minhas-vagas            Gerenciamento de vagas       C
 */
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { OportunidadesComponent } from './pages/oportunidades/oportunidades.component';
import { DetalheOportunidadeComponent } from './pages/detalhe-oportunidade/detalhe-oportunidade.component';
import { MinhasVagasComponent } from './pages/minhas-vagas/minhas-vagas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'oportunidades', component: OportunidadesComponent },
  { path: 'oportunidades/:id', component: DetalheOportunidadeComponent },
  { path: 'minhas-vagas', component: MinhasVagasComponent },
  { path: '**', redirectTo: 'login' }
];
