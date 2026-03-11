import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
// import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ApiOperation, ApiTags, ApiResponse } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-users.dto';
import { UpdateUserDto } from './dto/update-users.dto';
import { ConfigService } from '@nestjs/config';
import { UserService } from './users.service';

@ApiTags('users') // Группировка в Swagger UI
@Controller('users')
export class UserController {
  //Способ плучение перменной из .env
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
  ) {}

  @Get('/')
  @ApiOperation({
    summary: 'Получить всех пользователей',
    description: 'Получаем массив с пользователями',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Список пользователей успешно получен',
  })
  async getAll() {
    const users = await this.userService.getAll();

    return {
      message: 'Пользователи получены',
      data: users,
      count: users.length,
    };
  }

  @Post('create')
  @HttpCode(HttpStatus.CREATED) // ✅ 201 Created для создания ресурса
  @ApiOperation({
    summary: 'Создание пользователя',
    description: 'Создает нового пользователя в системе',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Пользователь успешно создан',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Неверные данные запроса',
  })
  async create(
    @Body() dto: CreateUserDto,
  ): Promise<{ message: string; data: CreateUserDto }> {
    // Создание пользователя
    const user = await this.userService.create(dto);
    return { message: `Пользовател ${user.name} создан`, data: user };
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Получить пользователя',
    description: 'пользователя по Id',
  })
  async getById(@Param('id') id: string) {
    const user = await this.userService.getById(id);
    return {
      message: 'Пользователь получен',
      data: user,
    };
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Обновление пользователя',
    description: 'Обновление пользователя по Id',
  })
  patch(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    console.log(`${id}`, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Удалить пользователя',
    description: 'Удалить пользователя по Id',
  })
  delete() {}
}
