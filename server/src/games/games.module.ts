import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { GamesSchema, Games } from './games.schema';
import { GamesController } from './games.controller';
import { GamesService } from './games.service';

@Module({
  // Модуль для работы с Mongoose
  imports: [
    ConfigModule, // Модуль для работы с переменными окружения
    MongooseModule.forFeature([{ name: Games.name, schema: GamesSchema }]), // Регистрируем схему Games в модуле
  ],
  controllers: [GamesController], // Контроллер для работы с игр
  providers: [GamesService], // Сервис для работы с игр
})
export class GamesModule {}
