import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/users.module';
import { GamesModule } from './games/games.module';
import { ConfigModule, ConfigService } from '@nestjs/config'; // Подключение БД
import { MongooseModule } from '@nestjs/mongoose'; // Подключение БД
import { getMongoConfig } from './configs/mongo.config'; // Подключение БД

@Module({
  imports: [
    // Тут начал подключать Mongoose
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../.env.prod' }), // Подключение process.env
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getMongoConfig,
      inject: [ConfigService],
    }),
    // Тут закончили подключать Mongoose
    //Поключаем модули (в каждом модуле мы регистрируем контроллеры и сервисы)
    AuthModule,
    UserModule,
    GamesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
