import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/users.module';
import { GameEntriesModule } from './game-entries/game-entries.module';
import { ConfigModule, ConfigService } from '@nestjs/config'; //TODO
import { MongooseModule } from '@nestjs/mongoose'; //TODO
import { GameEntriesController } from './game-entries/game-entries.controller';
import { getMongoConfig } from './configs/mongo.config';

@Module({
  imports: [
    // Тут начал подключать Mongoose
    ConfigModule.forRoot({ isGlobal: true }), // Подключение process.envы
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
