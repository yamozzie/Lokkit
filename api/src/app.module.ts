import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from '../../db/data-source';
import { FoldersModule } from './folders/folders.module';
import { VaultItemsModule } from './vault-items/vaultItems.module';
import { SessionsModule } from './sessions/sessions.module';

@Module({
  imports: [UsersModule, FoldersModule, VaultItemsModule, SessionsModule,
    TypeOrmModule.forRoot(AppDataSource.options)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
