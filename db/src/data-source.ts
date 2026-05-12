import { DataSource } from 'typeorm';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { User } from '../../api/src/users/user.entity';
import { Session } from '../../api/src/sessions/session.entity';
import { Folder } from '../../api/src/folders/entities/folder.entity';
import { File } from '../../api/src/files/entities/files.entity';
import { VaultItem } from '../../api/src/vault-items/entities/vault-items.entity';

const envFile = process.env.NODE_ENV === 'production'
  ? '.env.production'
  : '.env.development';

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Session, Folder, File, VaultItem],
  migrations: [path.join(process.cwd(), 'db/src/migrations/*{.ts,.js}')],
  synchronize: false,
});