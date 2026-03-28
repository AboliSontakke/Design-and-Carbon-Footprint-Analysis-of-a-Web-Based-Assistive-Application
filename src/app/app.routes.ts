import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./auth/login').then(m => m.LoginComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./home.component').then(m => m.HomeComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then(m => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'hearing',
    loadChildren: () => import('./hearing/hearing.module')
      .then(m => m.HearingModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'speech',
    loadChildren: () => import('./speech/speech.module')
      .then(m => m.SpeechModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'vision',
    loadChildren: () => import('./vision/vision.module')
      .then(m => m.VisionModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/carbon-dashboard')
        .then(m => m.CarbonDashboard),
    canActivate: [AuthGuard]   // optional but recommended
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register').then(m => m.RegisterComponent)
  },

  // ✅ ALWAYS KEEP WILDCARD LAST
  { path: '**', redirectTo: '' }
];