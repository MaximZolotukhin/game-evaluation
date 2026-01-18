import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/users.module';
import { GameEntriesModule } from './game-entries/game-entries.module';
import { ConfigModule, ConfigService } from '@nestjs/config'; // Подключение БД
import { MongooseModule } from '@nestjs/mongoose'; // Подключение БД
import { getMongoConfig } from './configs/mongo.config'; // Подключение БД
import { GameEntriesController } from './game-entries/game-entries.controller';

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
    AuthModule,
    UserModule,
    GameEntriesModule,
  ],
  controllers: [AppController, GameEntriesController],
  providers: [AppService],
})
export class AppModule {}
