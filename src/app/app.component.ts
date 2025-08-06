// app.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  actions: Array<any> = [
    { titre: "Accueil", route: "/accueil" },

    { titre: "Liste des clients", route: "/clients" }, // Nouvelle action pour la liste des clients
    { titre: "Ajouter Client", route: "/ajouterClient" } // Nouvelle action pour ajouter un client
  ];

  actionCourante: any;

  setActionCourante(a: any) {
    this.actionCourante = a;
  }
}
