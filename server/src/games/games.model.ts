export class GamesModel {
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
  gameName: string; // Название игры
  platform: string; // Платформа
  players: number; // Количество игроков
  publisher: string; // Издатель
  developer: string; // Разработчик
  yearOfRelease: number; // Год выпуска
  genres: string[]; // Жанры игры
  photoPreview: string; // Фото-превью игры
  graphics: string[]; // Графика тип (например 8bit), 2D, 3D, etc.
  description: string; // Описание игры
  linksOnGamesFromSteam: string; // Ссылка на игру в Steam
  screenShots: string[]; // Скриншоты игры
  video: string[]; // Видео игры
  DLC: string[]; // Дополнения к игре
  playersOpinion: string; // Мнение игрока
  evaluation: {
    // Оценка игры от 1 до 5
    graphics: number; // Графика
    history: number; // Сюжет
    gameplay: number; // Геймплей
    soundtrack: number; // Музыка
    characters: number; // Персонажи
    interface: number; // Интерфейс игры
    landscape: number; // Проработка ландшафта
    optimization: number; // Оптимизация
    inGameControls: number; // Управление в игре
  }; // Оценка игры от 1 до 5
  averageRating?: number; // Средняя оценка от 1 до 5
  createdBy: string; // ID создателя (ObjectId в БД, string в TypeScript)
  technicalSpecifications?: {
    // Технические характеристики игры
    min: {
      // Минимальные системные требования
      OS: string;
      CPU: string; // Процессор
      RAM: string; // Оперативная память
      GPU: string; // Видеокарта
      DiskSpace: string; // Объем диска
      SoundCard: string; // Звуковая карта
    };
    recommend: {
      // Рекомендуемые системные требования
      OS: string;
      CPU: string; // Процессор
      RAM: string; // Оперативная память
      GPU: string; // Видеокарта
      DiskSpace: string; // Объем диска
      SoundCard: string; // Звуковая карта
    };
  };
}
