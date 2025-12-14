export class FindGameEntriesDto {
  limit: number;
  platform?: string;
  developer?: string; // Разработчик
  yearOfRelease?: number; // Год выпуска
  genres?: string[]; // Жанры игры
}
