import { Injectable, Logger } from '@nestjs/common';
import { AuditAction, AuditEntity, AuditLogEntity } from './entities/audit-log.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

export interface LogEventParams {
  userId: string | null | undefined;
  action: AuditAction;
  entityType?: AuditEntity;
  entityId?: string;
  ipAddress?: string;
  userAgent: string;
}

@Injectable()
export class AuditLogService {
    private readonly logger = new Logger(AuditLogService.name);

    constructor(
        @InjectRepository(AuditLogEntity)
        private auditLogRepository: Repository<AuditLogEntity>
    ) {}

    async log(params: LogEventParams): Promise<void> {
        try {
            const entry = this.auditLogRepository.create({
                userId: params.userId,
                action: params.action,
                entityType: params.entityType ?? null,
                entityId: params.entityId ?? null,
                ipAddress: params.ipAddress,
                userAgent: params.userAgent,
            });
            await this.auditLogRepository.save(entry);
        } catch (err) {
            this.logger.error('Failed to write audit log entry', err);
        }
  }
}
