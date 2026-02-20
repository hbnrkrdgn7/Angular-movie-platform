import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { Observable, startWith, switchMap, map } from 'rxjs';
import { Router } from '@angular/router';

import { TmdbService } from '../../core/services/tmdb.services';
import { FavoritesService } from '../../core/services/favorites.service';
import { PosterPipe } from '../../shared/pipes/poster.pipe';
import { Movie } from '../../core/interfaces/movie.interface';
import { MediaType } from '../../core/enums/media-type.enum';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TranslationService } from '../../core/services/translation.service';
import { Toast, ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-discover',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PosterPipe, TranslatePipe],
  templateUrl: './discover.html',
  styleUrls: ['./discover.scss']
})
export class DiscoverComponent implements OnInit {

  movies$!: Observable<Movie[]>;
  genres$!: Observable<any>;
  countries$!: Observable<any>;
  providers$!: Observable<any>;
  MediaType = MediaType;

  filterForm = new FormGroup({
    mediaType: new FormControl<MediaType>(MediaType.Movie),
    genre: new FormControl<number | null>(null),
    year: new FormControl<number | null>(null),
    country: new FormControl<string | null>(null),
    platform: new FormControl<number | null>(null),
    sortBy: new FormControl<string>('popularity.desc')
  });

  constructor(
    private tmdb: TmdbService,
    private favorites: FavoritesService,
    private router: Router,
    private translate: TranslationService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.countries$ = this.tmdb.getCountries();

    this.filterForm.get('mediaType')!.valueChanges.pipe(
      startWith(this.filterForm.value.mediaType),
      switchMap(type => {
        this.genres$ = this.tmdb.getGenres(type!).pipe(
          map(res => res.genres)
        );
        this.providers$ = this.tmdb.getProviders(type!).pipe(
          map(res => res.results)
        );
        return [];
      })
    ).subscribe();

    this.applyFilters();
  }

  applyFilters() {
    const filters = this.filterForm.value;

    this.movies$ = this.tmdb.discover(
      filters.mediaType!,
      this.buildParams(filters)
    ).pipe(
      map(res => {
        if (res.results.length === 0) {
          this.toastr.info(
            this.translate.translate('noResultsToast')
          );
        }
        return res.results;
      })
    );
  }

  buildParams(filters: any) {
    const params: any = {};

    if (filters.genre) {
      params['with_genres'] = filters.genre;
    }

    if (filters.year) {
      if (filters.mediaType === MediaType.Movie) {
        params['primary_release_year'] = filters.year;
      } else {
        params['first_air_date_year'] = filters.year;
      }
    }

    if (filters.country) {
      params['with_origin_country'] = filters.country;
    }

    if (filters.platform) {
      params['with_watch_providers'] = filters.platform;
      params['watch_region'] = 'US';
    }

    if (filters.sortBy) {
      params['sort_by'] = filters.sortBy;
    }

    return params;
  }

  resetFilters() {
    this.filterForm.reset({
      mediaType: MediaType.Movie,
      sortBy: 'popularity.desc'
    });

    this.applyFilters();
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

  private regionNames = new Intl.DisplayNames(['tr'], { type: 'region' });

  getCountryName(code: string): string {
    return this.regionNames.of(code) ?? code;
  }

  years = Array.from(
    { length: 30 },
    (_, i) => new Date().getFullYear() - i
  );
}