import {
  Body,
  Controller,
  Post,
  Get,
  // Param,
  // Delete,
  // Patch,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBody, ApiResponse } from '@nestjs/swagger';
// import { GamesModel } from './games.model';
// import { CreateGamesDto } from './dto/create-games.dto';
import { ConfigService } from '@nestjs/config';
// import { FindGamesDto } from './dto/find-games.dto';
import { GamesService } from './games.service';
import { CreateGamesDto } from './dto/create-games.dto';
import { FindGamesDto } from './dto/find-games.dto';

@ApiTags('games')
@Controller('games')
export class GamesController {
  constructor(
    private readonly configService: ConfigService,
    private readonly gamesService: GamesService,
  ) {}

  @Get('/')
  @ApiOperation({
    summary: 'Получение всех игр',
    description: 'Получает все игры',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Список игр успешно получен',
  })
  async getAll() {
    const games = await this.gamesService.getAll();
    return {
      message: 'Игры получены',
      data: games,
      count: games.length,
    };
  }

  @Post('create')
  @HttpCode(HttpStatus.CREATED) // ✅ 201 Created для создания ресурса
  @ApiOperation({
    summary: 'Создание записи о игре',
    description: 'Создает запись о игре',
  })
  @ApiBody({ type: CreateGamesDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Игра успешно создана',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Неверные данные запроса',
  })
  async create(@Body() dto: CreateGamesDto) {
    const games = await this.gamesService.create(dto);
    return { message: 'Игра успешно создана', games };
  }

  @Post('find')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Поиск игр по фильтрам',
    description:
      'Находит игры по заданным критериям (название, платформа, жанр, год и т.д.)',
  })
  @ApiBody({ type: FindGamesDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Игры найдены',
  })
  async find(@Body() dto: FindGamesDto) {
    const games = await this.gamesService.find(dto);
    return {
      message: 'Игры найдены',
      data: games,
      count: games.length,
    };
  }
  // find(@Body() dto: FindGamesDto) {
  //   return { message: 'Register stub', dto };
  // }
  // async find(@Body() dto: findGameEntriesDto) {}

  // @Get(':id')
  // @ApiOperation({
  //   summary: 'Получение записи о игре',
  //   description: 'Получает запись о игре',
  // })
  // get(@Param('id') id: string) {
  //   this.configService.get('PORT');
  //   return { message: 'Register stub', id };
  // }
  // // async get(@Param('id') id: string) {
  // //   this.configService.get('PORT');
  // //   return { message: 'Register stub', id };
  // // }

  // @Delete(':id')
  // @ApiOperation({
  //   summary: 'Удаление записи о игре',
  //   description: 'Удаляет запись о игре',
  // })
  // delete(@Param('id') id: string) {
  //   return { message: 'Register stub', id };
  // }
  // // async delete(@Param('id') id: string) {}

  // @Patch(':id')
  // @ApiOperation({
  //   summary: 'Обновление записи о игре',
  //   description: 'Обновляет запись о игре',
  // })
  // patch(@Param('id') id: string, @Body() dto: GamesModel) {
  //   return { message: 'Register stub', id, dto };
  // }
  // // async patch(@Param('id') id: string, @Body() dto: GameEntriesModel) {}

  // @HttpCode(200)
  // @Post('find')
  // @ApiOperation({
  //   summary: 'Получение всех записей о играх',
  //   description: 'Получает все записи о играх',
  // })
  // find(@Body() dto: FindGamesDto) {
  //   return { message: 'Register stub', dto };
  // }
  // async find(@Body() dto: findGameEntriesDto) {}
}
