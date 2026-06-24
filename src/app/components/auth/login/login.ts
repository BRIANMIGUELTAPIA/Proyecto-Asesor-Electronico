import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']   // ✅ aquí está conectado el CSS
})
export class Login {
  correo = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  login() {
    if (!this.correo || !this.password) {
      this.errorMessage = 'Por favor ingresa tu correo y contraseña';
      return;
    }
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      alert(`Simulación de login con correo: ${this.correo}`);
    }, 1000);
  }

  loginRapido(tipo: string) {
    if (tipo === 'user') {
      this.correo = 'user@demo.com';
      this.password = '123456';
    } else if (tipo === 'admin') {
      this.correo = 'admin@demo.com';
      this.password = '123456';
    }
    this.login();
  }
}
