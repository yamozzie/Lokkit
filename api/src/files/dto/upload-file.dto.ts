import { IsString, IsUUID } from "class-validator";

export class UploadFileDto {
    @IsUUID()
    vaultItemId!: string;

    @IsString()
    iv!: string
}