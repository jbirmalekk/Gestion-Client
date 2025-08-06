// clients.component.ts
import { Component, OnInit } from '@angular/core';
import { ClientsService } from '../services/clients.service';
import { NgForm } from '@angular/forms';
import { Client } from '../models/client'; // Adjust the path based on your project structure


@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css']
})
export class ClientsComponent implements OnInit {

  clients: Array<Client> = [];
  clientCourant=new Client();
  modeEdition: boolean = false;

  constructor(private clientsService: ClientsService) { }

  ngOnInit(): void {
    console.log("Initialisation du composant....")
    this.consulterClients();
  }

  consulterClients() {
    console.log("Récupération des données ")
    this.clientsService.getAllClients()
      .subscribe(
        {
          next: data => {
            console.log("Succès GET");
            this.clients = data;
          },
          error: err => {
            console.log("Erreur GET");
          }
        }
      )
  }

  deleteClient(c: Client) {
    // Afficher une boîte de dialogue pour confirmer la suppression
    let reponse: boolean = confirm("Voulez-vous supprimer le client : " + c.nom + " ?");
    if (reponse) {
      console.log("Suppression confirmée...");
      // Chercher l'indice du client à supprimer
      let index: number = this.clients.indexOf(c);
      console.log("Indice du client à supprimer : " + index);
      if (index !== -1) {
        // Supprimer dans le BackEnd
        this.clientsService.deleteClient(c.id)
          .subscribe(
            {
              next: () => {
                console.log("Succès DELETE");
                // Supprimer dans la partie Front End (dans le tableau clients)
                this.clients.splice(index, 1);
                console.log("Suppression du client : " + c.email);
              },
              error: err => {
                console.log("Erreur DELETE");
              }
            }
          );
      }
    } else {
      console.log("Suppression annulée...");
    }
  }

  editerClient(c: Client) {
    this.clientCourant = { ...c };
    this.modeEdition = true;
  }

  validerFormulaire(form: NgForm) {
    console.log(form.value);
    // Validation et ajout du nouveau client
    let nouveau: boolean = true;
    let index = 0;
    do {
      // Ajoutez ici la logique de validation, si nécessaire
      // ...

      index++;
    } while (nouveau && index < this.clients.length);
  }

  updateClient(nouveau: Client, ancien: Client) {
    // Mettre à jour dans le BackEnd
    this.clientsService.updateClient(ancien.id, nouveau)
      .subscribe(
        {
          next: () => {
            console.log("Succès PUT");
            // Mettre à jour le client aussi dans le tableau "clients" (FrontEnd)
            Object.assign(ancien, nouveau);
            console.log('Mise à jour du client : ' + ancien.nom);
          },
          error: err => {
            console.log("Erreur PUT");
          }
        }
      )
  }
  
}
