import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Client } from '../client';
import { Client as ClientModel } from '../models/client.model';

@Component({
  selector: 'app-add-client',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-client.html',
  styleUrl: './add-client.css',
})
export class AddClient {
  client: ClientModel = {
    name: '',
    email: '',
    phone: '',
    company: '',
    address: ''
  };

  constructor(
    private clientService: Client,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.client.name && this.client.email) {
      this.clientService.addClient(this.client);
      alert('Client added successfully!');
      this.router.navigate(['/clients']);
    } else {
      alert('Please fill all required fields!');
    }
  }

  onCancel(): void {
    this.router.navigate(['/clients']);
  }
}