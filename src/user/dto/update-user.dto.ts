import { ApiProperty } from '@nestjs/swagger';

// update-user.dto.ts
export class UpdateUserDto {
  @ApiProperty({
    description: 'Имя пользователя',
    example: 'Сергей',
    required: false,
  })
  name?: string;

  lastname?: string;
  nickname?: string;
  email?: string;
  password?: string;
  avatar?: string;
}
