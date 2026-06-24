import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { App } from './app/app';
import { Login } from './app/components/auth/login/login';
import { Register } from './app/components/auth/register/register';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path: 'login', component: Login },
      { path: 'register', component: Register },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ])
  ]
});
