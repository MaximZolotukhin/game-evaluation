export class UserModel {
  _id?: string; // Добавь ID
  name: string;
  lastname: string;
  nickname: string;
  email: string;
  password: string;
  friends: string[]; // Массив ID друзей
  games?: string[]; // Массив ID игр пользователя
  createdAt?: Date;
  updatedAt?: Date;
  avatar?: string;
  isActive?: boolean;
  role: string;
}
