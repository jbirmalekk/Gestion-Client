import { Component, OnInit } from '@angular/core';
import { ClientsService } from '../services/clients.service';
import { Client } from '../models/client'; 
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-ajout-client',
  templateUrl: './ajout-client.component.html',
  styleUrls: ['./ajout-client.component.css']
})
export class AjoutClientComponent implements OnInit {
  clients: Array<Client> = [];
  nouveauClient = new Client();

  constructor(private clientsService: ClientsService) {}

  ngOnInit(): void {
    // récupérer la liste des clients existants
    this.consulterClients();
  }

  consulterClients() {
    console.log("Récupérer la liste des clients");
    // Appeler la méthode 'getAllClients' du service pour récupérer les données du JSON
    this.clientsService.getAllClients()
      .subscribe(
        {
          // En cas de succès
          next: data => {
            console.log("Succès GET");
            this.clients = data;
          },

          // En cas d'erreur
          error: err => {
            console.log("Erreur GET");
          }
        }
      )
  }

  validerFormulaire(form: NgForm) {
    console.log(form.value);
    this.ajouterClient(form.value);
    form.reset();
  }

  ajouterClient(nouveau: Client) {
    console.log('nouveau');
    // ajouter dans le BackEnd  
    this.clientsService.saveClient(nouveau)
      .subscribe(
        {
          next: newClient => {
            console.log("Succès POST");
            console.log("Ajout d'un nouveau client:" + nouveau.id);
          },
          error: err => {
            console.log("Erreur POST");
          }
        }
      )
  }
}