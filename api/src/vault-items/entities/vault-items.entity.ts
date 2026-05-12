import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/user.entity";
import { Folder } from "../../folders/entities/folder.entity";
import { File } from "../../files/entities/files.entity";

export const VaultItemType = {
  LOGIN: 'login',
  NOTE: 'note',
  CARD: 'card',
  FILE: 'file',
} as const;

export type VaultItemType = typeof VaultItemType[keyof typeof VaultItemType];

@Entity('vault_items')
export class VaultItem {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'user_id' })
    userId!: string;

    @Column({ name: 'folder_id', nullable: true })
    folderId!: string | null;

    @Column({ type: 'varchar' })
    type!: VaultItemType;

    @Column()
    title!: string;

    @Column({name: 'encrypted_data', type: 'text' })
    encryptedData!: string;

    @Column({ type: 'text' })
    iv!: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @ManyToOne(() => User, user => user.vaultItems)
    @JoinColumn({ name: 'user_id' })
    user!: User;

    @ManyToOne(() => Folder, { nullable: true })
    @JoinColumn({ name: 'folder_id' })
    folder!: Folder | null;

    @ManyToOne(() => File, files => files.vaultItem)
    files!: File[];
}