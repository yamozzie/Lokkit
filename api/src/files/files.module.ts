import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { File } from './files.entity';

@Module({
    imports: [TypeOrmModule.forFeature([File])],
    exports: [TypeOrmModule],
})
export class FilesModule {}