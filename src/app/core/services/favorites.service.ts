import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Movie } from '../interfaces/movie.interface';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from './translation.service';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {

    private platformId = inject(PLATFORM_ID);
    private isBrowser = isPlatformBrowser(this.platformId);

    private favoritesSubject = new BehaviorSubject<Movie[]>([]);
    favorites$ = this.favoritesSubject.asObservable();

    constructor(private toastr: ToastrService, private translation: TranslationService) {
        if (this.isBrowser) {
            const stored = localStorage.getItem('favorites');
            if (stored) {
                this.favoritesSubject.next(JSON.parse(stored));
            }
        }
    }

    toggleFavorite(movie: Movie) {

        const current = this.favoritesSubject.value;
        const exists = current.find(m => m.id === movie.id);

        let updated: Movie[];

        if (exists) {

            updated = current.filter(m => m.id !== movie.id);

            this.toastr.warning(
                this.translation.translate('removedFavorite')
            );

        } else {

            updated = [...current, movie];

            this.toastr.success(
                this.translation.translate('addedFavorite')
            );

        }

        this.favoritesSubject.next(updated);

        if (this.isBrowser) {
            localStorage.setItem('favorites', JSON.stringify(updated));
        }

    }

    isFavorite(movieId: number): boolean {
        return this.favoritesSubject.value.some(m => m.id === movieId);
    }
}