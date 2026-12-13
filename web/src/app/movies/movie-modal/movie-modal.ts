import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Movie, NewMovie } from '../../models/movie';
import { StreamingChannel } from '../../models/streaming-channel';

@Component({
  selector: 'app-movie-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modal.html',
  styleUrl: './movie-modal.css',
})
export class MovieModal {
  private fb = inject(FormBuilder);

  channelList = input.required<StreamingChannel[]>();
  movie = input<Movie | null>(null);        // se presente: modalità modifica
  save = output<NewMovie>();

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    subtitle: [''],
    director: ['', Validators.required],
    description: ['', Validators.required],
    channels: [[] as number[]],
  });

  constructor() {
    effect(() => {
      const m = this.movie();
      if (m) {
        this.form.patchValue({
          title: m.title,
          subtitle: m.subtitle ?? '',
          director: m.director,
          description: m.description,
          channels: m.channels,
        });
      } else {
        this.form.reset();
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    this.save.emit({ ...value, subtitle: value.subtitle || null });
    if (!this.movie()) this.form.reset(); // dopo una creazione il form riparte vuoto
  }
}
