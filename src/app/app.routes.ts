import { Routes } from '@angular/router';
import { App } from "./app";
import { Login } from "./components/auth/login/login";
import { Register } from "./components/auth/register/register";

const appRoutes = [
  { path: "", component: App, pathMatch: "full" },
  { path: "login", component: Login, pathMatch: "full" },
  { path: "register", component: Register, pathMatch: "full" },
];
export const routes: Routes = [];
