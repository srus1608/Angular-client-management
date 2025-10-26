import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Client } from '../client';
import { Client as ClientModel } from '../models/client.model';

@Component({
  selector: 'app-client-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
})
export class ClientList implements OnInit {
  clients: ClientModel[] = [];

  constructor(private clientService: Client) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clients = this.clientService.getClients();
  }

  deleteClient(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this client?')) {
      this.clientService.deleteClient(id);
      this.loadClients();
    }
  }
}