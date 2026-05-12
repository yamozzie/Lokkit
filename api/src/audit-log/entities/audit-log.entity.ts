import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/user.entity";

export enum AuditAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  LOGIN_FAILED = 'LOGIN_FAILED',
}

export enum AuditEntity {
  VAULT_ITEM = 'VAULT_ITEM',
  FOLDER = 'FOLDER',
  FILE = 'FILE',
  SESSION = 'SESSION',
}

@Entity('audit_log')
export class AuditLogEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'user_id', type: 'uuid', nullable: true })
    userId!: string | null;

    @Column({ type: 'enum', enum: AuditAction })
    action!: AuditAction;

    @Column({ name: 'entity_type', type: 'enum', enum: AuditEntity, nullable: true })
    entityType!: AuditEntity | null;

    @Column({ name: 'entity_id', type: 'uuid', nullable: true })
    entityId!: string | null;

    @Column({ name: 'ip_address', type: 'varchar'})
    ipAddress!: string;

    @Column({ name: 'user_agent', type: 'text' })
    userAgent!: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'user_id' })
    user!: User;
}