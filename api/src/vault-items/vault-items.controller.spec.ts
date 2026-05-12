import { Test, TestingModule } from '@nestjs/testing';
import { VaultItemsController } from './vault-items.controller';

describe('VaultItemsController', () => {
  let controller: VaultItemsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VaultItemsController],
    }).compile();

    controller = module.get<VaultItemsController>(VaultItemsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
