type imgUrl = string;
export class AuthModleTs {
  _id?: string;
  email: string;
  passwordHash: string;
  login: string;
  avatar?: imgUrl;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  isAdmin: boolean;
}
