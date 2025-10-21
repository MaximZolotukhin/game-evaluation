export class GameEntriesModel {
  id?: string;
  gameName: string;
  title: string;
  description: string;
  linksOnGamesFromSteam: string;
  screenShots: string[];
  video: string[];
  evalution: {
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
    min: {
      OS: string;
      CPU: string;
      RAM: string;
      GPU: string;
      DiskSpace: string;
      SoundCard: string;
    };
    recommend: {
      OS: string;
      CPU: string;
      RAM: string;
      GPU: string;
      DiskSpace: string;
      SoundCard: string;
    };
  };
}
