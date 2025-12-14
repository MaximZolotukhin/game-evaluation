export class ResponseUserDto {
  id: string;
  name: string;
  lastname: string;
  nickname: string;
  email: string;
  friends: string[];
  games?: string[];
  createdAt: Date;
  updatedAt: Date;
  avatar?: string;
  isActive: boolean;
}
