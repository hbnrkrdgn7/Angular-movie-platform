import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService, AppLanguage } from '../../core/services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent {
  showLangMenu = false;

  constructor(private language: LanguageService) { }

  toggleLangMenu() {
    this.showLangMenu = !this.showLangMenu;
  }

  setLang(lang: AppLanguage) {
    this.language.setLanguage(lang);
    this.showLangMenu = false;
    location.reload();
  }
}