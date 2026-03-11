import { ApiProperty } from '@nestjs/swagger';

export class FindGamesDto {
  @ApiProperty({
    description: 'Лимит результатов на странице',
    example: 10,
    required: false,
    default: 10,
  })
  limit?: number;

  @ApiProperty({
    description: 'Номер страницы (начинается с 1)',
    example: 1,
    required: false,
    default: 1,
  })
  page?: number;

  @ApiProperty({
    description: 'Название игры (поиск по частичному совпадению)',
    example: 'Witcher',
    required: false,
  })
  gameName?: string;

  @ApiProperty({
    description: 'Типы графики',
    example: ['3D', '2D'],
    required: false,
    type: [String],
  })
  graphics?: string[];

  @ApiProperty({
    description: 'Платформа',
    example: 'PC',
    required: false,
  })
  platform?: string;

  @ApiProperty({
    description: 'Год выпуска',
    example: 2015,
    required: false,
  })
  yearOfRelease?: number;

  @ApiProperty({
    description: 'Жанры игры',
    example: ['RPG', 'Action'],
    required: false,
    type: [String],
  })
  genres?: string[];

  @ApiProperty({
    description: 'Разработчик',
    example: 'CD Projekt Red',
    required: false,
  })
  developer?: string;

  @ApiProperty({
    description: 'Издатель',
    example: 'CD Projekt Red',
    required: false,
  })
  publisher?: string;

  @ApiProperty({
    description: 'Минимальная средняя оценка',
    example: 4.0,
    required: false,
  })
  averageRating?: number;

  @ApiProperty({
    description: 'ID создателя',
    example: '507f1f77bcf86cd799439011',
    required: false,
  })
  createdBy?: string;
}
