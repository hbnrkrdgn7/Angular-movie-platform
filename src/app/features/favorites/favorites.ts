import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { FavoritesService } from '../../core/services/favorites.service';
import { Movie } from '../../core/interfaces/movie.interface';
import { PosterPipe } from '../../shared/pipes/poster.pipe';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, PosterPipe, TranslatePipe],
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.scss']
})
export class FavoritesComponent {

  favorites$!: Observable<Movie[]>;

  constructor(
    private favorites: FavoritesService,
    private router: Router
  ) {
    this.favorites$ = this.favorites.favorites$;
  }

  goToDetail(movie: Movie) {
    this.router.navigate(['/movie', movie.id]);
  }

  toggleFavorite(movie: Movie, event: MouseEvent) {
    event.stopPropagation();
    this.favorites.toggleFavorite(movie);
  }

  isFavorite(id: number): boolean {
    return this.favorites.isFavorite(id);
  }
}