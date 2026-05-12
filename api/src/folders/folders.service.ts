import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Folder } from './entities/folder.entity';
import { Repository } from 'typeorm';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';

@Injectable()
export class FoldersService {
    constructor(
        @InjectRepository(Folder)
        private foldersRepository: Repository<Folder>,
    ) {}

    async create(userId: string, dto: CreateFolderDto) {
        if (dto.parentId) {
            const parent = await this.foldersRepository.findOne({ 
                where: { id: dto.parentId, userId } 
            });
            if (!parent) {
                throw new NotFoundException('Parent folder not found');
            }
        }

        const folder = this.foldersRepository.create({
            ...dto,
            userId
        });

        return await this.foldersRepository.save(folder);
    }

    async findAll(userId: string) {
        return await this.foldersRepository.find({ where: { userId } })
    }

    async findOne(userId: string, id: string) {
        const folder = await this.foldersRepository.findOne({ where: { userId, id } })

        if (!folder) {
            throw new NotFoundException('Folder not found');
        }

        return folder
    }

    async update(userId: string, id: string, dto: UpdateFolderDto) {
        await this.findOne(userId, id)
        return this.foldersRepository.update({ id, userId }, dto)
    }

    async delete(userId: string, id: string) {
        await this.findOne(userId, id)
        return this.foldersRepository.delete({ id, userId })
    }
}
