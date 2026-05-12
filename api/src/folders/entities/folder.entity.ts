import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/user.entity";

@Entity('folders')
export class Folder {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'user_id' })
    userId!: string;

    @Column({ name: 'parent_id', nullable: true })
    parentId!: string | null;

    @Column()
    name!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user!: User;

    @ManyToOne(() => Folder, folder => folder.children, { nullable: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'parent_id' })
    parent!: Folder | null;

    @OneToMany(() => Folder, folder => folder.parent)
    children!: Folder[];
}