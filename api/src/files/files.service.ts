import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { File } from './entities/files.entity';
import { Repository } from 'typeorm';
import { UploadFileDto } from './dto/upload-file.dto';

@Injectable()
export class FilesService {
    constructor(
        @InjectRepository(File)
        private filesRepository: Repository<File>
    ) {}

    async upload(userId: string, dto: UploadFileDto, file: Express.Multer.File) {
        const newFile = this.filesRepository.create({
            userId,
            vaultItemId: dto.vaultItemId,
            originalName: file.originalname,
            mimeType: file.mimetype,
            sizeBytes: file.size,
            iv: dto.iv,
            data: file.buffer,
        })

        const saved = await this.filesRepository.save(newFile);

        const { data, ...result } = saved;

        return result
    }

    async findAll(userId: string) {
        return await this.filesRepository.find({
            where: { userId },
            select: [ 'id', 'originalName', 'sizeBytes', 'mimeType', 'vaultItemId', 'createdAt']
        })
    }

    async findOne(userId: string, id: string) {
        const file = await this.filesRepository.findOne({
            where: { userId, id },
            select: [ 'id', 'originalName', 'sizeBytes', 'mimeType', 'vaultItemId', 'createdAt']
        })

        if (!file) {
            throw new NotFoundException('File not found')
        }

        return file
    }

    async download(userId: string, id: string) {
        const file = await this.filesRepository.findOne({ where: { userId, id } })

        if (!file) {
            throw new NotFoundException('File not found')
        }

        return file
    }

    async delete(userId: string, id: string) {
        await this.findOne(userId, id)
        return this.filesRepository.delete({ id })
    }
}
