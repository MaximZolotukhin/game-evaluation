import { Injectable } from '@nestjs/common';
import { Games, GamesDocument } from './games.schema';
import { Model, QueryFilter, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateGamesDto } from './dto/create-games.dto';
import { FindGamesDto } from './dto/find-games.dto';

@Injectable()
export class GamesService {
  constructor(
    @InjectModel(Games.name) private gamesModel: Model<GamesDocument>,
  ) {}

  async getAll(): Promise<GamesDocument[]> {
    // .find() - находит все документы в коллекции
    return this.gamesModel.find().exec();
  }

  async create(createUserDto: CreateGamesDto) {
    // .create() - создаёт новый документ в БД
    const games = new this.gamesModel(createUserDto);
    return games.save(); // .save() - сохраняет документ в БД
  }

  async find(findGamesDto: FindGamesDto): Promise<GamesDocument[]> {
    const query: QueryFilter<GamesDocument> = {};

    // Поиск по названию игры (регистронезависимый поиск)
    if (findGamesDto.gameName) {
      query.gameName = { $regex: findGamesDto.gameName, $options: 'i' };
    }

    // Фильтр по платформе
    if (findGamesDto.platform) {
      query.platform = findGamesDto.platform;
    }

    // Фильтр по году выпуска
    if (findGamesDto.yearOfRelease) {
      query.yearOfRelease = findGamesDto.yearOfRelease;
    }

    // Фильтр по жанрам (игра должна содержать хотя бы один из указанных жанров)
    if (findGamesDto.genres && findGamesDto.genres.length > 0) {
      query.genres = { $in: findGamesDto.genres };
    }

    // Фильтр по типам графики
    if (findGamesDto.graphics && findGamesDto.graphics.length > 0) {
      query.graphics = { $in: findGamesDto.graphics };
    }

    // Фильтр по разработчику
    if (findGamesDto.developer) {
      query.developer = { $regex: findGamesDto.developer, $options: 'i' };
    }

    // Фильтр по издателю
    if (findGamesDto.publisher) {
      query.publisher = { $regex: findGamesDto.publisher, $options: 'i' };
    }

    // Фильтр по минимальной средней оценке
    if (findGamesDto.averageRating !== undefined) {
      query.averageRating = { $gte: findGamesDto.averageRating };
    }

    // Фильтр по создателю
    if (findGamesDto.createdBy) {
      query.createdBy = new Types.ObjectId(findGamesDto.createdBy);
    }

    // Выполняем запрос с лимитом
    const { limit = 10, page = 1 } = findGamesDto;
    const skip = (page - 1) * limit;

    return this.gamesModel.find(query).skip(skip).limit(limit).exec();
  }
}
