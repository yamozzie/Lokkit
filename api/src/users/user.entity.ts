import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Folder } from "../folders/entities/folder.entity";
import { VaultItem } from "../vault-items/entities/vault-items.entity";
import { Session } from "../sessions/session.entity";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string

    @Column({ unique: true })
    email!: string;
    
    @Column({ name: 'password_hash' })
    passwordHash!: string;

    @Column({ name: 'encryption_salt', type: 'text', nullable: true })
    encryptionSalt!: string | null;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @Column({name: 'last_login_at', type: 'timestamp', nullable: true, default: null})
    lastLoginAt!: Date | null;

    @OneToMany(() => Session, session => session.user)
    sessions!: Session[];

    @OneToMany(() => Folder, folder => folder.user)
    folders!: Folder[];

    @OneToMany(() => VaultItem, vaultItem => vaultItem.user)
    vaultItems!: VaultItem[];
}