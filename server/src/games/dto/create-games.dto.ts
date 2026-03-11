import { ApiProperty } from '@nestjs/swagger';

export class EvaluationDto {
  @ApiProperty({
    description: 'Оценка графики (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  graphics: number;

  @ApiProperty({
    description: 'Оценка сюжета (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  history: number;

  @ApiProperty({
    description: 'Оценка геймплея (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  gameplay: number;

  @ApiProperty({
    description: 'Оценка саундтрека (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  soundtrack: number;

  @ApiProperty({
    description: 'Оценка персонажей (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  characters: number;

  @ApiProperty({
    description: 'Оценка интерфейса (от 1 до 5)',
    example: 4,
    minimum: 1,
    maximum: 5,
  })
  interface: number;

  @ApiProperty({
    description: 'Оценка проработки ландшафта (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  landscape: number;

  @ApiProperty({
    description: 'Оценка оптимизации (от 1 до 5)',
    example: 4,
    minimum: 1,
    maximum: 5,
  })
  optimization: number;

  @ApiProperty({
    description: 'Оценка управления в игре (от 1 до 5)',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  inGameControls: number;
}

// Класс для системных требований
export class SystemRequirementsDto {
  @ApiProperty({
    description: 'Операционная система',
    example: 'Windows 10 64-bit',
  })
  OS: string;

  @ApiProperty({
    description: 'Процессор',
    example: 'Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940',
  })
  CPU: string;

  @ApiProperty({
    description: 'Оперативная память',
    example: '8 GB RAM',
  })
  RAM: string;

  @ApiProperty({
    description: 'Видеокарта',
    example: 'NVIDIA GPU GeForce GTX 660 / AMD GPU Radeon HD 7870',
  })
  GPU: string;

  @ApiProperty({
    description: 'Объем диска',
    example: '35 GB available space',
  })
  DiskSpace: string;

  @ApiProperty({
    description: 'Звуковая карта',
    example: 'DirectX compatible',
  })
  SoundCard: string;
}

// Класс для технических характеристик
export class TechnicalSpecificationsDto {
  @ApiProperty({
    description: 'Минимальные системные требования',
    type: SystemRequirementsDto,
    example: {
      OS: 'Windows 10 64-bit',
      CPU: 'Intel CPU Core i5-2500K 3.3GHz',
      RAM: '8 GB RAM',
      GPU: 'NVIDIA GPU GeForce GTX 660',
      DiskSpace: '35 GB available space',
      SoundCard: 'DirectX compatible',
    },
  })
  min: SystemRequirementsDto;

  @ApiProperty({
    description: 'Рекомендуемые системные требования',
    type: SystemRequirementsDto,
    example: {
      OS: 'Windows 10 64-bit',
      CPU: 'Intel CPU Core i7-3770 3.4 GHz / AMD CPU AMD FX-8350 4 GHz',
      RAM: '16 GB RAM',
      GPU: 'NVIDIA GPU GeForce GTX 770 / AMD GPU Radeon R9 290',
      DiskSpace: '35 GB available space',
      SoundCard: 'DirectX compatible',
    },
  })
  recommend: SystemRequirementsDto;
}

export class CreateGamesDto {
  @ApiProperty({
    description: 'Название игры',
    example: 'The Witcher 3: Wild Hunt',
  })
  gameName: string;

  @ApiProperty({ description: 'Платформа', example: 'PC' })
  platform: string;

  @ApiProperty({ description: 'Количество игроков', example: 1 })
  players: number;

  @ApiProperty({ description: 'Издатель', example: 'CD Projekt Red' })
  publisher: string; // Издатель

  @ApiProperty({ description: 'Разработчик', example: 'CD Projekt Red' })
  developer: string; // Разработчик

  @ApiProperty({ description: 'Год выпуска', example: 2015 })
  yearOfRelease: number; // Год выпуска

  @ApiProperty({ description: 'Жанры игры', example: ['RPG', 'Action'] })
  genres: string[]; // Жанры игры

  @ApiProperty({
    description: 'Фото-превью игры',
    example: 'https://example.com/photo.jpg',
  })
  photoPreview: string; // Фото-превью игры

  @ApiProperty({
    description: 'Графика',
    example: 'Графика тип (например 8bit), 2D, 3D,',
  })
  graphics: string[]; // Графика тип (например 8bit), 2D, 3D, etc.

  @ApiProperty({
    description: 'Описание игры',
    example: 'Игра про ведьмака',
  })
  description: string; // Описание игры

  @ApiProperty({
    description: 'Ссылка на игру в Steam',
    example: 'https://store.steampowered.com/app/292030/',
  })
  linksOnGamesFromSteam: string; // Ссылка на игру в Steam

  @ApiProperty({
    description: 'Скриншоты игры',
    example: [
      '/uploads/screenshots/game-123/shot1.jpg',
      '/uploads/screenshots/game-123/shot2.jpg',
    ],
    type: [String],
  })
  screenShots: string[]; // Скриншоты игры

  @ApiProperty({
    description: 'Видео игры',
    example: ['/uploads/videos/game-123/video1.mp4'],
    type: [String],
  })
  video: string[]; // Видео игры

  @ApiProperty({
    description: 'Дополнения к игре (DLC)',
    example: ['Blood and Wine', 'Hearts of Stone'],
    type: [String],
  })
  DLC: string[]; // Дополнения к игре

  @ApiProperty({
    description: 'Мнение игрока об игре',
    example: 'Отличная игра с интересным сюжетом и красивой графикой',
  })
  playersOpinion: string; // Мнение игрока

  @ApiProperty({
    description: 'Оценка игры по различным критериям (от 1 до 5)',
    type: EvaluationDto,
    example: {
      graphics: 5,
      history: 5,
      gameplay: 5,
      soundtrack: 5,
      characters: 5,
      interface: 4,
      landscape: 5,
      optimization: 4,
      inGameControls: 5,
    },
  })
  evaluation: EvaluationDto;

  @ApiProperty({ description: 'Средняя оценка от 1 до 5', example: 5 })
  averageRating?: number; // Средняя оценка от 1 до 5

  @ApiProperty({
    description: 'ID создателя (ObjectId в БД, string в TypeScript)',
    example: 'ID создателя (ObjectId в БД, string в TypeScript)',
  })
  createdBy: string; // ID создателя (ObjectId в БД, string в TypeScript)

  @ApiProperty({
    description: 'Технические характеристики игры (системные требования)',
    type: TechnicalSpecificationsDto,
    required: false,
    example: {
      min: {
        OS: 'Windows 10 64-bit',
        CPU: 'Intel CPU Core i5-2500K 3.3GHz',
        RAM: '8 GB RAM',
        GPU: 'NVIDIA GPU GeForce GTX 660',
        DiskSpace: '35 GB available space',
        SoundCard: 'DirectX compatible',
      },
      recommend: {
        OS: 'Windows 10 64-bit',
        CPU: 'Intel CPU Core i7-3770 3.4 GHz',
        RAM: '16 GB RAM',
        GPU: 'NVIDIA GPU GeForce GTX 770',
        DiskSpace: '35 GB available space',
        SoundCard: 'DirectX compatible',
      },
    },
  })
  technicalSpecifications?: TechnicalSpecificationsDto;
}
