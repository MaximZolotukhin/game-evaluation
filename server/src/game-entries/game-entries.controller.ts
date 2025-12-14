import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Delete,
  Patch,
  HttpCode,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { GameEntriesModel } from './game-entries.model';
import { ConfigService } from '@nestjs/config';
import { FindGameEntriesDto } from './dto/find-game-entries';

@ApiTags('game-entries')
@Controller('game-entries')
export class GameEntriesController {
  constructor(private readonly configService: ConfigService) {}

  @Post('create')
  @ApiOperation({
    summary: 'Создание записи о игре',
    description: 'Создает запись о игре',
  })
  //dto: Omit<GameEntriesModel, '_id'> выбираем все поля кроме _id
  // async create(@Body() dto: Omit<GameEntriesModel, '_id'>) {}
  create(@Body() dto: Omit<GameEntriesModel, '_id'>) {
    return { message: 'Register stub', dto };
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Получение записи о игре',
    description: 'Получает запись о игре',
  })
  get(@Param('id') id: string) {
    this.configService.get('PORT');
    return { message: 'Register stub', id };
  }
  // async get(@Param('id') id: string) {
  //   this.configService.get('PORT');
  //   return { message: 'Register stub', id };
  // }

  @Delete(':id')
  @ApiOperation({
    summary: 'Удаление записи о игре',
    description: 'Удаляет запись о игре',
  })
  delete(@Param('id') id: string) {
    return { message: 'Register stub', id };
  }
  // async delete(@Param('id') id: string) {}

  @Patch(':id')
  @ApiOperation({
    summary: 'Обновление записи о игре',
    description: 'Обновляет запись о игре',
  })
  patch(@Param('id') id: string, @Body() dto: GameEntriesModel) {
    return { message: 'Register stub', id, dto };
  }
  // async patch(@Param('id') id: string, @Body() dto: GameEntriesModel) {}

  @HttpCode(200)
  @Post('find')
  @ApiOperation({
    summary: 'Получение всех записей о играх',
    description: 'Получает все записи о играх',
  })
  find(@Body() dto: FindGameEntriesDto) {
    return { message: 'Register stub', dto };
  }
  // async find(@Body() dto: findGameEntriesDto) {}
}
