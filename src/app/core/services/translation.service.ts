import { Injectable } from '@angular/core';
import { LanguageService, AppLanguage } from './language.service';

@Injectable({ providedIn: 'root' })
export class TranslationService {

    private translations = {
        'tr-TR': {
            home: 'AnaSayfa',
            discover: 'Keşfet',
            favorites: 'Favoriler',
            search: 'Arama',
            filter: 'Filtrele',
            reset: 'Filtreyi Temizle',
            type: 'Tür',
            category: 'Kategori',
            year: 'Yıl',
            country: 'Ülke',
            platform: 'Platform',
            sort: 'Sıralama',
            myfavorites: 'Favorilerim',
            searching: 'Film ve dizilerde ara',
            navbartitle: 'Film Platformu',
            hometitle: 'Popüler Dizi ve Filmler',
            noresults: 'Sonuç bulunamadı',
            addedFavorite: 'Favorilere eklendi',
            removedFavorite: 'Favorilerden çıkarıldı',
            noResultsToast: 'Sonuç bulunamadı',
            errorToast: 'Bir hata oluştu',
            all: 'Tümü',
            movie: 'Film',
            tv: 'Dizi',
            popularDesc: 'Popüler ↓',
            popularAsc: 'Popüler ↑',
            ratingDesc: 'Puan ↓',
            ratingAsc: 'Puan ↑',
            newOld: 'Yeni → Eski',
            oldNew: 'Eski → Yeni',

        },
        'en-US': {
            home: 'Home',
            discover: 'Discover',
            favorites: 'Favorites',
            search: 'Search',
            filter: 'Apply Filter',
            reset: 'Reset Filter',
            type: 'Type',
            category: 'Category',
            year: 'Year',
            country: 'Country',
            platform: 'Platform',
            sort: 'Sort',
            movie: 'Film',
            myfavorites: 'My Favorites',
            searching: 'Search for movies and TV shows',
            navbartitle: 'Movie Platform',
            hometitle: 'Popular Movies and TV Shows',
            noresults: 'No results found',
            addedFavorite: 'Added to favorites',
            removedFavorite: 'Removed from favorites',
            noResultsToast: 'No results found',
            errorToast: 'Something went wrong',
            all: "All",
            tv: "TV",
            popularDesc: 'Popular ↓',
            popularAsc: 'Popular ↑',
            ratingDesc: 'Rating ↓',
            ratingAsc: 'Rating ↑',
            newOld: 'Newest First',
            oldNew: 'Oldest First',
        }
    };

    constructor(private language: LanguageService) { }

    translate(key: string): string {
        const lang = this.language.current;
        return this.translations[lang][key as keyof typeof this.translations['tr-TR']] || key;
    }
}