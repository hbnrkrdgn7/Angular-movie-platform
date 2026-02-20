import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Movie } from '../interfaces/movie.interface';
import { map, Observable } from 'rxjs';
import { LanguageService } from './language.service';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  constructor(private http: HttpClient,
    private language: LanguageService
  ) { }

  getPopularMovies(): Observable<Movie[]> {

    return this.http
      .get<{ results: Movie[] }>(
        `${environment.tmdb.baseUrl}/movie/popular`, {
        params: {
          language: this.language.current
        }
      }
      )
      .pipe(
        map(response => response.results)
      );

  }
  searchMovies(query: string) {
    return this.http.get<{ results: Movie[] }>(
      `${environment.tmdb.baseUrl}/search/movie`,
      {
        params: {
          query,
          language: this.language.current
        }
      }
    );
  }
  getMovieDetail(id: number) {
    return this.http.get<any>(
      `${environment.tmdb.baseUrl}/movie/${id}`,
      {
        params: {
          language: this.language.current
        }
      }
    );
  }
  getGenres(type: string) {
    return this.http.get<any>(
      `${environment.tmdb.baseUrl}/genre/${type}/list`,
      {
        params: {
          language: this.language.current
        }
      }
    );
  }

  discover(type: string, params: any) {

    return this.http.get<any>(
      `${environment.tmdb.baseUrl}/discover/${type}`,
      {
        params: {
          ...params,
          language: this.language.current
        }
      }
    );

  }
  getProviders(type: string) {
    return this.http.get<any>(
      `${environment.tmdb.baseUrl}/watch/providers/${type}`
    );
  }
  getCountries() {
    return this.http.get<any>(
      `${environment.tmdb.baseUrl}/configuration/countries`
    );
  }

}
