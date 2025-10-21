export class UserModel {
  _id?: string; // Добавь ID
  name: string;
  lastname: string;
  nickname: string;
  email: string;
  password: string;
  friends: string[]; // Массив ID друзей
  games?: string[]; // Массив ID игр пользователя
  _createdAt?: Date;
  _updatedAt?: Date;
  avatar?: string;
  isActive?: boolean;
}
