import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/users.module';
import { GameEntriesModule } from './game-entries/game-entries.module';
import { ConfigModule, ConfigService } from '@nestjs/config'; //TODO
import { MongooseModule } from '@nestjs/mongoose'; //TODO
import { GameEntriesController } from './game-entries/game-entries.controller';

@Module({
  imports: [
    // Тут начал подключать Mongoose
    ConfigModule.forRoot({ isGlobal: true }), // Подключение process.env
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const uri = configService.get<string>('MONGO_URI');
        return {
          uri,
          connectionFactory: (connection) => {
            connection.on('connected', () => {
              console.log('✅ MongoDB подключена успешно!');
            });
            connection.on('error', (err) => {
              console.error('❌ Ошибка подключения MongoDB:', err.message);
            });
            return connection;
          },
        };
      },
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
