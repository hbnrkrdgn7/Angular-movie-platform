Movie Platform

Angular ile geliştirilmiş, TMDB API kullanan modern bir film & dizi keşif uygulaması.

Özellikler

-Popüler filmleri listeleme
-Film arama
-Favorilere ekleme
-Gelişmiş filtreleme (Tür, Kategori, Yıl, Ülke, Platform, Sıralama)
-Türkçe / İngilizce dil desteği
-Modern dark UI
-Çoklu Dil Sistemi

Proje özel bir LanguageService + TranslatePipe yapısı kullanır.

TR / EN arasında geçiş yapılabilir
Navbar, başlıklar ve butonlar otomatik güncellenir
TMDB API çağrıları seçilen dile göre yapılır
Kategoriler (Genres) dile göre gelir

Kullanım örneği:

{{ 'discover' | t }}



Teknolojiler

-Angular (Standalone Architecture)
-RxJS
-SCSS
-TMDB API
-HttpInterceptor (Bearer Token)
-Custom i18n Pipe


Çalıştırma 

npm install
ng serve


# MoviePlatformAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

