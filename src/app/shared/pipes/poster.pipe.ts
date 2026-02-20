import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../environments/environment';

@Pipe({
  name: 'poster',
  standalone: true
})
export class PosterPipe implements PipeTransform {

  transform(posterPath: string | null): string {

    if (!posterPath) {
      return 'https://via.placeholder.com/300x450?text=No+Image';
    }

    return `${environment.tmdb.imageBaseUrl}${posterPath}`;
  }
}
