import { Test, TestingModule } from '@nestjs/testing';
import { GameEntriesService } from './game-entries.service';

describe('GameEntriesService', () => {
  let service: GameEntriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GameEntriesService],
    }).compile();

    service = module.get<GameEntriesService>(GameEntriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
