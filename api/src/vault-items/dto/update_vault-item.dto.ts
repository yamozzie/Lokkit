import { PartialType } from "@nestjs/mapped-types";
import { CreateVaultItemDto } from "./create_vault-item.dto";

export class UpdateVaultItemDto extends PartialType(CreateVaultItemDto) {}