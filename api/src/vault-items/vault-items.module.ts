import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VaultItem } from './entities/vault-items.entity';
import { VaultItemsController } from './vault-items.controller';
import { VaultItemsService } from './vault-items.service';

@Module({
    imports: [TypeOrmModule.forFeature([VaultItem])],
    exports: [TypeOrmModule],
    controllers: [VaultItemsController],
    providers: [VaultItemsService],
})
export class VaultItemsModule {}
