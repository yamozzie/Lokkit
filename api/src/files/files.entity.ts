import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../users/user.entity";
import { VaultItem } from "../vault-items/entities/vault-items.entity";

@Entity('files')
export class File {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'user_id' })
    userId!: string;

    @Column({ name: 'vault_item_id' })
    vaultItemId!: string;

    @Column({ name: 'original_name' })
    originalName!: string;

    @Column({ name: 'storage_path' })
    storagePath!: string;

    @Column({ name: 'mime_type' })
    mimeType!: string;

    @Column({ name: 'size_bytes'})
    sizeBytes!: number;

    @Column({ type: 'text' })
    iv!: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user!: User;

    @ManyToOne(() => VaultItem, vaultItem => vaultItem.files)
    @JoinColumn({ name: 'vault_item_id' })
    vaultItem!: VaultItem;
}