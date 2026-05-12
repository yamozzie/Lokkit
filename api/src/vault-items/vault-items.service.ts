import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VaultItem } from './entities/vault-items.entity';
import { Repository } from 'typeorm';
import { CreateVaultItemDto } from './dto/create_vault-item.dto';
import { UpdateVaultItemDto } from './dto/update_vault-item.dto';
import { Folder } from '../folders/entities/folder.entity';

@Injectable()
export class VaultItemsService {
    constructor(
        @InjectRepository(VaultItem)
        private vaultItemsRepository: Repository<VaultItem>,

        @InjectRepository(Folder)
        private foldersRepository: Repository<Folder>
    ) {}

    async create(userId: string, dto: CreateVaultItemDto) {
        if (dto.folderId) {
            const folder = await this.foldersRepository.findOne({
                where: { id: dto.folderId, userId }
            });
            if (!folder) {
                throw new NotFoundException('Folder not found')
            }
            const item = this.vaultItemsRepository.create({
            ...dto,
            userId
        })

            return await this.vaultItemsRepository.save(item)
        }
    }

    async findAll(userId: string) {
        return await this.vaultItemsRepository.find({ where: { userId } })
    }

    async findOne(userId: string, id: string) {
        const item = await this.vaultItemsRepository.findOne({ where: { userId, id } })
        if (!item) {
            throw new NotFoundException('Record not found')
        }
        return item
    }

    async update(userId: string, id: string, dto: UpdateVaultItemDto) {
        if (dto.folderId) {
            const folder = await this.foldersRepository.findOne({
                where: { id: dto.folderId, userId }
            });
            if (!folder) {
                throw new NotFoundException('Folder not found')
            }
            await this.findOne(userId, id)
            
            return await this.vaultItemsRepository.update({ id }, dto)
        }
    }

    async delete(userId: string, id: string) {
        await this.findOne(userId, id);
        return await this.vaultItemsRepository.delete({ id })
    }
}
