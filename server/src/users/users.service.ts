import { Injectable } from '@nestjs/common';
// Импортируем декоратор для внедрения модели
import { InjectModel } from '@nestjs/mongoose';
// Импортируем модель User
import { User, UserDocument } from './users.schema';
// Импортируем Model из Mongoose
import { Model } from 'mongoose';
import { UpdateUserDto } from './dto/update-users.dto';
import { CreateUserDto } from './dto/create-users.dto';

@Injectable()
export class UserService {
  // @InjectModel() - внедряет Mongoose модель в сервис
  // User.name - имя модели ('User')
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async getAll(): Promise<UserDocument[]> {
    // .find() - находит все документы в коллекции
    return this.userModel.find().exec();
  }

  // Получение пользователя по ID
  async getById(id: string) {
    // .findById() - находит документ по _id
    return this.userModel.findById(id).exec();
  }

  // Создание нового пользователя
  async create(createUserDto: CreateUserDto) {
    // .create() - создаёт новый документ в БД
    const user = new this.userModel(createUserDto);
    return user.save(); // .save() - сохраняет документ в БД
  }

  async updateById(id: string, updateUserDto: UpdateUserDto) {
    // .findByIdAndUpdate() - находит документ по _id и обновляет его
    // updateUserDto теперь имеет правильный тип UpdateUserDto вместо any

    return this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .exec();
  }

  async deleteById(id: string) {
    // .findByIdAndDelete() - находит документ по _id и удаляет его
    return this.userModel.findByIdAndDelete(id).exec();
  }

  // Получить пользователя с друзьями (populate загружает связанные документы)
  async getByIdWithFriends(id: string) {
    return this.userModel
      .findById(id)
      .populate('friends') // Загружает полные данные друзей вместо только ID
      .exec();
  }

  // Добавить друга
  async addFriend(userId: string, friendId: string) {
    return this.userModel
      .findByIdAndUpdate(
        userId,
        { $addToSet: { friends: friendId } }, // $addToSet - добавляет только если ещё нет
        { new: true },
      )
      .exec();
  }

  // Удалить друга
  async removeFriend(userId: string, friendId: string) {
    return this.userModel
      .findByIdAndUpdate(
        userId,
        { $pull: { friends: friendId } },
        { new: true },
      )
      .exec();
  }
}

// TODO
