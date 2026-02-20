import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { LanguageService } from '../../core/services/language.service';

@Pipe({
    name: 't',
    standalone: true,
    pure: false
})
export class TranslatePipe implements PipeTransform {

    constructor(
        private translation: TranslationService,
        private language: LanguageService
    ) { }

    transform(value: string): string {
        this.language.current;
        return this.translation.translate(value);
    }
}