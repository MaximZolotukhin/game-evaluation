import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
// import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('users') // Группировка в Swagger UI
@Controller('users')
export class UserController {
  @Get('/')
  @ApiOperation({
    summary: 'Получить всех пользователей',
    description: 'Получаем массив с пользователями',
  })
  getAll() {}

  @Get(':id')
  @ApiOperation({
    summary: 'Получить пользователя',
    description: 'пользователя по Id',
  })
  getById() {}

  @Post('create')
  @ApiOperation({
    summary: 'Создание пользователя',
    description: 'Создает нового пользователя в системе',
  })
  create(@Body() dto: CreateUserDto): {
    message: string;
    data: CreateUserDto;
  } {
    return { message: 'User создан', data: dto };
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Обновление пользователя',
    description: 'Обновление пользователя по Id',
  })
  patch(@Param('id') id: string, @Body() dto: UpdateUserDto) {}

  @Delete(':id')
  @ApiOperation({
    summary: 'Удалить пользователя',
    description: 'Удалить пользователя по Id',
  })
  delete() {}
}
