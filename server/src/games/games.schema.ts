import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { GameGenres } from './enums/game-genres.enums';
import { GameGraphics } from './enums/game-graphics.enum';

// Создаём тип для документа MongoDB (добавляет методы Mongoose)
export type GamesDocument = Games & Document;

@Schema({
  timestamps: true,
  collection: 'games',
})
export class Games {
  @Prop({ required: true, trim: true })
  gameName: string;

  @Prop({ required: true, trim: true })
  platform: string; // Платформа

  @Prop({ required: true })
  players: number; // Количество игроков

  @Prop({ default: 'Неизвестный', trim: true })
  publisher: string; // Издатель

  @Prop({ default: 'Неизвестный', trim: true })
  developer: string; // Разработчик

  @Prop({ required: true })
  yearOfRelease: number; // Год выпуска

  @Prop({
    type: [String],
    enum: Object.values(GameGenres), // Важно: Object.values() для получения массива значений
    default: [],
  })
  genres: string[]; // Жанры игры

  @Prop({ required: true, trim: true })
  photoPreview: string; // Фото-превью игры

  @Prop({
    type: [String],
    enum: Object.values(GameGraphics),
    required: true,
  })
  graphics: string[]; // Массив типов графики (например 8bit, 2D, 3D, etc.)

  @Prop({ required: true, trim: true })
  description: string; // Описание игры

  @Prop({ required: true, trim: true })
  linksOnGamesFromSteam: string; // Ссылка на игру в Steam

  @Prop({ type: [String], required: true })
  screenShots: string[];

  @Prop({ type: [String], required: true })
  video: string[];

  @Prop({ type: [String], required: true })
  DLC: string[];

  @Prop({ required: true, trim: true })
  playersOpinion: string; // Мнение игрока

  @Prop({
    type: {
      graphics: { type: Number, min: 1, max: 5 },
      history: { type: Number, min: 1, max: 5 },
      gameplay: { type: Number, min: 1, max: 5 },
      soundtrack: { type: Number, min: 1, max: 5 },
      characters: { type: Number, min: 1, max: 5 },
      interface: { type: Number, min: 1, max: 5 },
      landscape: { type: Number, min: 1, max: 5 },
      optimization: { type: Number, min: 1, max: 5 },
      inGameControls: { type: Number, min: 1, max: 5 },
    },
    required: true,
    _id: false,
  })
  evaluation: {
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

  // Средняя оценка (вычисляется автоматически из evaluation)
  @Prop({
    type: Number,
    min: 1,
    max: 5,
    required: false, // Вычисляется автоматически, не передаётся напрямую
  })
  averageRating?: number; // Средняя оценка от 1 до 5

  @Prop({
    type: {
      min: {
        OS: { type: String, trim: true },
        CPU: { type: String, trim: true },
        RAM: { type: String, trim: true },
        GPU: { type: String, trim: true },
        DiskSpace: { type: String, trim: true },
        SoundCard: { type: String, trim: true },
      },
      recommend: {
        OS: { type: String, trim: true },
        CPU: { type: String, trim: true },
        RAM: { type: String, trim: true },
        GPU: { type: String, trim: true },
        DiskSpace: { type: String, trim: true },
        SoundCard: { type: String, trim: true },
      },
    },
    required: false,
    _id: false,
  })
  technicalSpecifications?: {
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

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  createdBy: MongooseSchema.Types.ObjectId;
}

export const GamesSchema = SchemaFactory.createForClass(Games);
