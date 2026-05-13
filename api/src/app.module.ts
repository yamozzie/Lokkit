import * as path from 'path';
import * as dotenv from 'dotenv';

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoldersModule } from './folders/folders.module';
import { VaultItemsModule } from './vault-items/vault-items.module';
import { SessionsModule } from './sessions/sessions.module';
import { AuthModule } from './auth/auth.module';
import { User } from './users/user.entity';
import { Session } from './sessions/session.entity';
import { Folder } from './folders/entities/folder.entity';
import { VaultItem } from './vault-items/entities/vault-items.entity';
import { File } from './files/entities/files.entity';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/guards/auth.guard';
import { FilesModule } from './files/files.module';
import { AuditLog } from './audit-log/entities/audit-log.entity';

const envFile = process.env.NODE_ENV === 'production'
  ? '.env.production'
  : '.env.development';

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

@Module({
  imports: [
    AuthModule,
    UsersModule,
    FoldersModule,
    VaultItemsModule,
    SessionsModule,
    FilesModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Session, Folder, VaultItem, File, AuditLog],
      synchronize: process.env.NODE_ENV !== 'production'
    }),
  ],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    }
  ],
})
export class AppModule {}