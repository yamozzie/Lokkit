import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Folder } from "../folders/folder.entity";
import { VaultItem } from "../vault-items/vault-items.entity";
import { Session } from "../sessions/session.entity";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string

    @Column({ unique: true })
    email!: string;
    
    @Column()
    passwordHash!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @OneToMany(() => Session, session => session.user)
    sessions!: Session[];

    @OneToMany(() => Folder, folder => folder.user)
    folders!: Folder[];

    @OneToMany(() => VaultItem, vaultItem => vaultItem.user)
    vaultItems!: VaultItem[];
}