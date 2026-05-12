import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID,  } from "class-validator";
import { VaultItemType } from "../entities/vault-items.entity";

export class CreateVaultItemDto {
    @IsEnum(VaultItemType)
    type!: VaultItemType;

    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    encryptedData!: string;

    @IsString()
    @IsNotEmpty()
    iv!: string;

    @IsUUID()
    @IsOptional()
    folderId?: string;
}