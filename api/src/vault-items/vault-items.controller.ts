import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { VaultItemsService } from './vault-items.service';
import { CreateVaultItemDto } from './dto/create_vault-item.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { UpdateVaultItemDto } from './dto/update_vault-item.dto';

@Controller('vault-items')
export class VaultItemsController {
    constructor(private readonly vaultItemsService: VaultItemsService) {}

    @Post()
    async create(@CurrentUser() user: User, @Body() dto: CreateVaultItemDto) {
        return await this.vaultItemsService.create(user.id, dto)
    }

    @Get()
    async findAll(@CurrentUser() user: User) {
        return await this.vaultItemsService.findAll(user.id)
    }

    @Get(':id')
    async findOne(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return await this.vaultItemsService.findOne(user.id, id)
    }

    @Patch(':id')
    async update(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateVaultItemDto) {
        return this.vaultItemsService.update(user.id, id, dto)
    }

    @Delete(':id')
    async delete(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
        return this.vaultItemsService.delete(user.id, id)
    }
}
