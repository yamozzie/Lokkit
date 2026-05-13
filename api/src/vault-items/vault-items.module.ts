import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VaultItem } from './entities/vault-items.entity';
import { VaultItemsController } from './vault-items.controller';
import { VaultItemsService } from './vault-items.service';
import { Folder } from '../folders/entities/folder.entity';

@Module({
    imports: [TypeOrmModule.forFeature([VaultItem, Folder])],
    exports: [TypeOrmModule],
    controllers: [VaultItemsController],
    providers: [VaultItemsService],
})
export class VaultItemsModule {}
