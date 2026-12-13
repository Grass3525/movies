export interface Movie {
  id: number;
  owner: string | null;
  title: string;
  subtitle: string | null;
  director: string;
  description: string;
  channels: number[];
}

export type NewMovie = Omit<Movie, 'id' | 'owner'>;
