import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { TmdbService } from '../../core/services/tmdb.services';
import { PosterPipe } from '../../shared/pipes/poster.pipe';
import { FavoritesService } from '../../core/services/favorites.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, PosterPipe],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.scss']
})
export class MovieDetailComponent implements OnInit {

  movie$!: Observable<any>;

  constructor(
    private route: ActivatedRoute,
    private tmdb: TmdbService,
    private favorites: FavoritesService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movie$ = this.tmdb.getMovieDetail(id);
  }

  toggleFavorite(movie: any) {
    this.favorites.toggleFavorite(movie);
  }

  isFavorite(id: number): boolean {
    return this.favorites.isFavorite(id);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}