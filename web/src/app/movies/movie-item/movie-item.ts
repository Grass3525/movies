import { Component, computed, inject, input, output } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { Movie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';

@Component({
  selector: 'app-movie-item',
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.css',
})
export class MovieItem {
  private auth = inject(AuthService);

  movie = input.required<Movie>();
  channels = input<StreamingChannel[]>([]);
  deleteMovie = output<number>();

  isOwner = computed(() => this.movie().owner === this.auth.username());

  channelNames = computed(() =>
    this.channels()
      .filter(c => this.movie().channels.includes(c.id))
      .map(c => c.name)
  );

  onDelete(): void {
    this.deleteMovie.emit(this.movie().id);
  }

  editMovie = output<Movie>();

  onEdit(): void {
    this.editMovie.emit(this.movie());
  }
}
