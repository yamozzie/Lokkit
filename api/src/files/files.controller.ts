import { BadRequestException, Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FilesService } from './files.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { UploadFileDto } from './dto/upload-file.dto';
import { Response } from 'express';

@Controller('files')
export class FilesController {
    constructor(private readonly filesService: FilesService) {}

    @Post()
    @UseInterceptors(FileInterceptor('file', {
        limits: {
            fileSize: 5 * 1024 * 1024
        },
        fileFilter: (req, file, callback) => {
            const allowedMimes = [
                'application/pdf',
                'image/jpeg',
                'image/png',
                'text/plain',
                'application/x-x509-ca-cert'
            ]
            if (allowedMimes.includes(file.mimetype)) {
                callback(null, true)
            } else {
                callback(new BadRequestException('File type not allowed'), false)
            }
        }
    }))
    async upload(@CurrentUser() user: User, @UploadedFile() file: Express.Multer.File, @Body() dto: UploadFileDto) {
        return await this.filesService.upload(user.id, dto,file)
    }

    @Get()
    async findAll(@CurrentUser() user: User) {
        return await this.filesService.findAll(user.id)
    }

    @Get(':id')
    async findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return await this.filesService.findOne(user.id, id)
    }

    @Get(':id/download')
    async download(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string, @Res() res: Response) {
        const file = await this.filesService.download(user.id, id)
        res.setHeader('Content-Type', file.mimeType)
        res.setHeader('Content-Disposition', `attachment; filename="${file.originalName}"`)
        res.send(file.data)
    }

    @Delete(':id')
    async delete(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return await this.filesService.delete(user.id, id)
    }
}
