import { Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './users.service';
import { ConfigModule } from '@nestjs/config';
// Импортируем MongooseModule для подключения схемы
import { MongooseModule } from '@nestjs/mongoose';
// Импортируем схему, которую мы создали
import { UserSchema, User } from './users.schema';
@Module({
  imports: [
    ConfigModule, // Модуль для работы с переменными окружения
    // MongooseModule.forFeature() - регистрирует схему в модуле
    // Это позволяет использовать модель User в сервисах через @InjectModel()
    MongooseModule.forFeature([
      {
        name: User.name, // Имя модели (будет 'User')
        schema: UserSchema, // Схема, которую мы создали
      },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
