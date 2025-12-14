import { ApiProperty } from '@nestjs/swagger';

export class AuthDto {
  @ApiProperty({ description: 'Логин пользователя', example: 'Petr Perviy' })
  login: string; // ник пользователя

  @ApiProperty({ description: 'Пароль пользователя', example: 'qwerty' })
  password: string; // пароль пользователя
}
