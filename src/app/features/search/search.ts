import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  Observable,
  startWith,
  map
} from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '../../core/services/translation.service';
import { TmdbService } from '../../core/services/tmdb.services';
import { FavoritesService } from '../../core/services/favorites.service';
import { Movie } from '../../core/interfaces/movie.interface';
import { PosterPipe } from '../../shared/pipes/poster.pipe';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PosterPipe, TranslatePipe],
  templateUrl: './search.html',
  styleUrls: ['./search.scss']
})
export class SearchComponent implements OnInit {

  searchControl = new FormControl('');
  movies$!: Observable<Movie[]>;

  constructor(
    private tmdb: TmdbService,
    private favorites: FavoritesService,
    private router: Router,
    private toastr: ToastrService,
    private translation: TranslationService
  ) { }

  ngOnInit(): void {

    this.movies$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query => {

        const trimmed = query?.trim();

        if (!trimmed) {
          return this.tmdb.getPopularMovies();
        }

        return this.tmdb.searchMovies(trimmed);

      }),
      map((res: any) => {

        const results = res.results ?? res;

        const currentQuery = this.searchControl.value?.trim();

        if (results.length === 0 && currentQuery) {
          this.toastr.info(
            this.translation.translate('noResultsToast')
          );
        }

        return results;

      })
    );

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