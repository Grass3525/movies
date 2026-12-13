import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Movie, NewMovie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';
import { ToastService } from '../../shared/toast-service';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';

@Component({
  selector: 'app-movie-list',
  imports: [MovieItem, MovieModal],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  private api = inject(MovieApi);
  private toast = inject(ToastService);

  movieList = signal<Movie[]>([]);
  channelList = signal<StreamingChannel[]>([]);
  editing = signal<Movie | null>(null);

  ngOnInit(): void {
    this.onGetMovieList();
    this.api.getChannelList().subscribe({
      next: channels => this.channelList.set(channels),
      error: () => this.toast.show('Cannot load channels', 'danger'),
    });
  }

  onGetMovieList(): void {
    this.api.getMovieList().subscribe({
      next: movies => this.movieList.set(movies),
      error: () => this.toast.show('Cannot load movies', 'danger'),
    });
  }

  startCreate(): void {
    this.editing.set(null);
  }

  startEdit(movie: Movie): void {
    this.editing.set({ ...movie });
  }

  onSave(movie: NewMovie): void {
    const current = this.editing();
    const request = current
      ? this.api.updateMovie(current.id, movie)
      : this.api.addMovie(movie);

    request.subscribe({
      next: () => {
        this.toast.show(current ? 'Movie updated' : 'Movie created');
        this.editing.set(null);
        this.onGetMovieList();
      },
      error: (e: HttpErrorResponse) =>
        this.toast.show(
          e.status === 403 ? 'You can only edit your own movies' : 'Operation failed',
          'danger'
        ),
    });
  }

  onDeleteMovie(id: number): void {
    this.api.deleteMovie(id).subscribe({
      next: () => {
        this.toast.show('Movie deleted');
        this.onGetMovieList();
      },
      error: (e: HttpErrorResponse) =>
        this.toast.show(
          e.status === 403 ? 'You can only delete your own movies' : 'Cannot delete the movie',
          'danger'
        ),
    });
  }
}
