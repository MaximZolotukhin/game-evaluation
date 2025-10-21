import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { GameEntriesModule } from './game-entries/game-entries.module';

@Module({
  imports: [AuthModule, UserModule, GameEntriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
