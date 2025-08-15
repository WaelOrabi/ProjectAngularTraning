  import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { App } from './app/app';
import { Home } from './app/components/home/home';
import { Login } from './app/components/login/login';
import { Register } from './app/components/register/register';
import { PhotoDetail } from './app/components/photo-detail/photo-detail';
import { Counter } from './app/components/counter/counter';

const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'photos/:id', component: PhotoDetail },
  { path: 'counter', component: Counter },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideBrowserGlobalErrorListeners()
  ]
}).catch(err => console.error(err));
