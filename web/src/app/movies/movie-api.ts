import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie, NewMovie } from '../models/movie';
import { StreamingChannel } from '../models/streaming-channel';

@Injectable({ providedIn: 'root' })
export class MovieApi {
  private http = inject(HttpClient);
  readonly API_URL = 'http://localhost:8000/api/v1';

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }

  getChannelList(): Observable<StreamingChannel[]> {
    return this.http.get<StreamingChannel[]>(`${this.API_URL}/channels/`);
  }

  addMovie(movie: NewMovie): Observable<Movie> {
    return this.http.post<Movie>(`${this.API_URL}/movies/`, movie);
  }

  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/movies/${id}/`);
  }

  updateMovie(id: number, movie: NewMovie): Observable<Movie> {
    return this.http.patch<Movie>(`${this.API_URL}/movies/${id}/`, movie);
  }
}
