import { Module } from '@nestjs/common';
import { GameEntriesController } from './game-entries.controller';

@Module({
  controllers: [GameEntriesController]
})
export class GameEntriesModule {}
