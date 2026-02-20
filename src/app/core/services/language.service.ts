import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'tr-TR' | 'en-US';

@Injectable({ providedIn: 'root' })
export class LanguageService {

    private languageSubject = new BehaviorSubject<AppLanguage>('tr-TR');
    language$ = this.languageSubject.asObservable();

    constructor() {

        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('appLang') as AppLanguage;
            if (saved) {
                this.languageSubject.next(saved);
            }
        }

    }

    get current(): AppLanguage {
        return this.languageSubject.value;
    }

    setLanguage(lang: AppLanguage) {

        if (typeof window !== 'undefined') {
            localStorage.setItem('appLang', lang);
        }

        this.languageSubject.next(lang);
    }
}