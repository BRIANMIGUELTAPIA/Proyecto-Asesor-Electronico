import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
onSubmit() {
throw new Error('Method not implemented.');
}
  nombre = '';
  correo = '';
  password = '';
isLoading: any;
formData: any;
successMessage: any;
errorMessage: any;

  constructor(private http: HttpClient) {}

  register() {
    this.http.post('http://localhost:3000/register', {
      nombre: this.nombre,
      correo: this.correo,
      password: this.password
    }).subscribe({
      next: () => alert('Cuenta creada'),
      error: err => alert('Error: ' + err.error)
    });
  }
}
