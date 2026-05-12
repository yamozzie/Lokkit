import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { FoldersService } from './folders.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';

@Controller('folders')
export class FoldersController {
    constructor(private readonly foldersService: FoldersService) {}

    @Post()
    async create(@CurrentUser() user: User, @Body() dto: CreateFolderDto) {
        return await this.foldersService.create(user.id, dto)
    }

    @Get()
    async findAll(@CurrentUser() user: User,) {
        return await this.foldersService.findAll(user.id)
    }

    @Get(':id')
    async findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return await this.foldersService.findOne(user.id, id)
    }

    @Patch(':id')
    async update(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateFolderDto) {
        return await this.foldersService.update(user.id, id, dto)
    }

    @Delete(':id')
    async delete(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return await this.foldersService.delete(user.id, id)
    }
}
