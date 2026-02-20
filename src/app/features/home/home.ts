import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Router, RouterModule } from '@angular/router';

import { SearchComponent } from '../search/search';
import { FavoritesComponent } from '../favorites/favorites';
import { TmdbService } from '../../core/services/tmdb.services';
import { FavoritesService } from '../../core/services/favorites.service';
import { Movie } from '../../core/interfaces/movie.interface';
import { PosterPipe } from '../../shared/pipes/poster.pipe';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SearchComponent,
    FavoritesComponent,
    PosterPipe,
    RouterModule,
    TranslatePipe
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {

  popularMovies$!: Observable<Movie[]>;

  showSearch = false;
  showFavorites = false;

  constructor(
    private tmdb: TmdbService,
    private favorites: FavoritesService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.popularMovies$ = this.tmdb.getPopularMovies();
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
    this.showFavorites = false;
  }

  toggleFavorites() {
    this.showFavorites = !this.showFavorites;
    this.showSearch = false;
  }

  goHome() {
    this.showSearch = false;
    this.showFavorites = false;
  }

  onToggleFavorite(movie: Movie, event: MouseEvent) {
    event.stopPropagation();
    this.favorites.toggleFavorite(movie);
  }

  isFavorite(id: number): boolean {
    return this.favorites.isFavorite(id);
  }

  goToDetail(movie: Movie) {
    this.router.navigate(['/movie', movie.id]);
  }
}