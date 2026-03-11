import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

// Создаём тип для документа MongoDB (добавляет методы Mongoose)
export type UserDocument = User & Document;

// Декоратор @Schema() создаёт Mongoose схему из класса
@Schema({
  timestamps: true, // Автоматически добавляет createdAt и updatedAt
  collection: 'users', // Имя коллекции в MongoDB (опционально)
})
export class User {
  // @Prop() - декоратор для определения свойств схемы
  @Prop({ required: true, trim: true }) // required - обязательное поле, trim - убирает пробелы
  name: string;

  @Prop({ required: true, trim: true })
  lastname: string;

  @Prop({ required: true, unique: true, trim: true }) // unique - уникальное значение
  nickname: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true }) // lowercase - приводит к нижнему регистру
  email: string;

  @Prop({ required: true, minlength: 6 }) // minlength - минимальная длина
  password: string;

  // Массив ссылок на других пользователей (друзей)
  // type: [MongooseSchema.Types.ObjectId] - массив ObjectId
  // ref: 'User' - ссылка на модель User (имя модели должно совпадать с тем, что в MongooseModule.forFeature)
  // default: [] - значение по умолчанию (пустой массив)
  @Prop({
    type: [MongooseSchema.Types.ObjectId],
    ref: 'User',
    default: [],
  })
  friends: MongooseSchema.Types.ObjectId[]; // Массив ObjectId, ссылающихся на других пользователей

  // Аналогично для игр (если у вас есть модель Game)
  @Prop({
    type: [MongooseSchema.Types.ObjectId],
    ref: 'GameEntries', // Замените 'Game' на имя вашей модели игр
    default: [],
  })
  games?: MongooseSchema.Types.ObjectId[];

  @Prop({
    required: false,
    trim: true,
    default: '/uploads/avatars/default-avatar.jpg', // Путь к заглушке по умолчанию
  })
  avatar?: string; // Путь к файлу аватара

  @Prop({ default: true }) // default: true - значение по умолчанию
  isActive?: boolean;

  @Prop({ required: true })
  role: string; //TODO: Сделать в базе схему для ролей пользователей
}

// SchemaFactory.createForClass() - создаёт Mongoose схему из класса с декораторами
export const UserSchema = SchemaFactory.createForClass(User);
