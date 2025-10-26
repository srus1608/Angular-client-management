import { Injectable } from '@angular/core';
import { Client as ClientModel, Meeting as MeetingModel } from './models/client.model';

@Injectable({
  providedIn: 'root'
})
export class Client {
  private clients: ClientModel[] = [];
  private nextId = 1;

  constructor() {
    // Sample data
    this.clients = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        company: 'ABC Corp',
        address: '123 Main St'
      }
    ];
    this.nextId = 2;
  }

  getClients(): ClientModel[] {
    return this.clients;
  }

  getClientById(id: number): ClientModel | undefined {
    return this.clients.find(c => c.id === id);
  }

  addClient(client: ClientModel): void {
    client.id = this.nextId++;
    this.clients.push(client);
  }

  updateClient(client: ClientModel): void {
    const index = this.clients.findIndex(c => c.id === client.id);
    if (index !== -1) {
      this.clients[index] = client;
    }
  }

  deleteClient(id: number): void {
    this.clients = this.clients.filter(c => c.id !== id);
  }
}