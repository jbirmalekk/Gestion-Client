// app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilClientComponent } from './accueil-client/accueil-client.component';
import { AjoutClientComponent } from './ajout-client/ajout-client.component';

// app-routing.module.ts
import { ClientsComponent } from './clients/clients.component';

const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilClientComponent },
  { path: 'clients', component: ClientsComponent },
  { path: 'ajouterClient', component: AjoutClientComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
