import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.HomeComponent)
  },
  {
    path: 'discover',
    loadComponent: () =>
      import('./features/discover/discover')
        .then(m => m.DiscoverComponent)
  },
  {
    path: 'movie/:id',
    loadComponent: () =>
      import('./features/movie-detail/movie-detail')
        .then(m => m.MovieDetailComponent)
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search').then(m => m.SearchComponent)
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./features/favorites/favorites').then(m => m.FavoritesComponent)
  },

];
