import { ApiProperty } from '@nestjs/swagger';

// update-user.dto.ts
export class UpdateUserDto {
  @ApiProperty({
    description: 'Имя пользователя',
    example: 'Сергей',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'Фамилия пользователя',
    example: 'Сергеев',
    required: false,
  })
  lastname?: string;

  @ApiProperty({
    description: 'Ник пользователя',
    example: 'Серж',
    required: false,
  })
  nickname?: string;

  @ApiProperty({
    description: 'Email пользователя',
    example: 'Emai@mail.ru',
    required: false,
  })
  email?: string;

  @ApiProperty({
    description: 'Пароль пользователя',
    example: 'qwerty',
    required: false,
  })
  password?: string;

  @ApiProperty({
    description: 'Ссылка на аватра',
    example: 'url (опционально)',
    required: false,
  })
  avatar?: string;
}
