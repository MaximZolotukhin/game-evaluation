export class GameEntriesModel {
  _id?: string;
  gameName: string; // Название игры
  platform: string; // Платформа
  palyers: string; // Количество игроков
  publisher: string; // Издатель
  developer: string; // Разработчик
  yearOfRelease: number; // Год выпуска
  genres: string[]; // Жанры игры
  photoPreview: string; // Фото-превью игры
  graphics: []; // Графика тип (например 8bit), 2D, 3D, etc.
  description: string; // Описание игры
  linksOnGamesFromSteam: string; // Ссылка на игру в Steam
  screenShots: string[]; // Скриншоты игры
  video: string[]; // Видео игры
  DLC: string[]; // Дополнения к игре
  playersOpinion: string; // Мнение игрока
  evalution: {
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
  createdBy: string; // ID создателя
  technicalSpecifications: {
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
