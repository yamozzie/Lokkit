import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VaultItem } from './vault-items.entity';

@Module({
    imports: [TypeOrmModule.forFeature([VaultItem])],
    exports: [TypeOrmModule],
})
export class VaultItemsModule {}
