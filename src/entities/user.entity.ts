export class UserEntity {
  id: string;
  name: string;
  lastname: string;
  email: string;
  password: string;
  friends: string[];
  games?: string[];
  createdAt: Date;
  updatedAt: Date;
  avatar?: string;
  isActive: boolean;
}
