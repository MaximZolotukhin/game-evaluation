// import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'Имя пользователя', example: 'Сергей' })
  name: string;

  @ApiProperty({ description: 'Фамилия пользователя', example: 'Сергеев' })
  lastname: string;

  @ApiProperty({ description: 'Ник пользователя', example: 'Серж' })
  nickname: string;

  @ApiProperty({ description: 'Email пользователя', example: 'Emai@mail.ru' })
  email: string;

  @ApiProperty({ description: 'Пароль пользователя', example: 'qwerty' })
  password: string;

  @ApiProperty({
    description: 'Ссылка на аватра',
    example: 'url (опционально)',
    required: false,
  })
  avatar?: string; // опционально при создании

  @ApiProperty({
    description: 'Активность пользователя',
    example: true,
    required: false,
  })
  isActive?: boolean;

  @ApiProperty({
    description: 'Роль пользователя',
    example: 'admin',
    required: false,
  })
  role: string;
}
