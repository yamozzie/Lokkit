import { Test, TestingModule } from '@nestjs/testing';
import { VaultItemsService } from './vault-items.service';

describe('VaultItemsService', () => {
  let service: VaultItemsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VaultItemsService],
    }).compile();

    service = module.get<VaultItemsService>(VaultItemsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
