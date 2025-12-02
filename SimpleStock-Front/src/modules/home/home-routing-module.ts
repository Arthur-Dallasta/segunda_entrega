import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home-component';
import { homeGuard } from '../../core/security/home-guard';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivateChild: [homeGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard-component/dashboard-component').then((m) => m.DashboardComponent),
      },
      {
        path: 'produtos',
        loadComponent: () =>
          import('./produto-component/produto-component').then((m) => m.ProdutoComponent),
      },
      {
        path: 'categorias',
        loadComponent: () =>
          import('./categoria-component/categoria-component').then((m) => m.CategoriaComponent),
      },
      {
        path: 'movimentacoes',
        loadComponent: () =>
          import('./movimentacao-component/movimentacao-component').then(
            (m) => m.MovimentacaoComponent
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
