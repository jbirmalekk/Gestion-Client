// clients.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client } from '../models/client'; // Adjust the path based on your project structure

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private urlHost = "http://localhost:9898/clients/";

  constructor(private http: HttpClient) { }

  getAllClients(): Observable<Array<Client>> {
    const headers = new HttpHeaders({
      'Access-Control-Allow-Origin': '*',
      'Accept': 'application/json'
    });

    return this.http.get<Array<Client>>(this.urlHost, { headers });
  }

  saveClient(nouveauClient: Client): Observable<Array<Client>> {
    return this.http.post<Array<Client>>(this.urlHost, nouveauClient, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  deleteClient(idClient: number | undefined): Observable<any> {
    return this.http.delete(`${this.urlHost}delete/${idClient}`);
  }

  updateClient(idClient: number | undefined, nouveauClient: Client): Observable<any> {
    return this.http.put(`${this.urlHost}${idClient}`, nouveauClient, {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
