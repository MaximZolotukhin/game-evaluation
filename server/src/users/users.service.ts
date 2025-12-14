import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    {
      id: 1,
      name: 'Алексей',
      lastname: 'Иванов',
      nickname: 'alex_ivanov',
      email: 'alex@example.com',
      friends: ['2', '3'],
      games: ['game1', 'game2'],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
      avatar: 'https://example.com/avatars/alex.jpg',
      isActive: true,
    },
    {
      id: 2,
      name: 'Мария',
      lastname: 'Петрова',
      nickname: 'maria_p',
      email: 'maria@example.com',
      friends: ['1'],
      games: ['game3'],
      createdAt: new Date('2024-01-16'),
      updatedAt: new Date('2024-01-18'),
      avatar: 'https://example.com/avatars/maria.jpg',
      isActive: true,
    },
    {
      id: 3,
      name: 'Дмитрий',
      lastname: 'Сидоров',
      nickname: 'dima_gamer',
      email: 'dmitry@example.com',
      friends: ['1'],
      games: ['game1', 'game3', 'game4'],
      createdAt: new Date('2024-01-17'),
      updatedAt: new Date('2024-01-19'),
      isActive: false, // без аватара и не активен
    },
  ];
  private idCounter = 4; // счетчик для ID

  // Получение всех пользователей
  getAll() {
    return this.users;
  }

  // Получение всех пользователей
  getById(id: string) {
    const user = this.users.find((user) => id === user.id.toString());
    return user;
  }
}
