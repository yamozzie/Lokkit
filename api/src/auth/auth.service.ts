import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { MoreThan, Repository } from 'typeorm';
import { Session } from '../sessions/session.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuditLogService } from '../audit-log/audit-log.service';
import { AuditAction, AuditEntity } from '../audit-log/entities/audit-log.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,

        @InjectRepository(Session)
        private sessionsRepository: Repository<Session>,
        
        private auditLogService: AuditLogService
    ) {}

    async register(dto: RegisterDto) {
        const existing = await this.usersRepository.findOne({ where: { email: dto.email}});
        if (existing) {
            throw new ConflictException('Email already in use');
        }

        const passwordHash = await bcrypt.hash(dto.password, 12);
        const encryptionSalt = crypto.randomBytes(16).toString('hex')

        const user = this.usersRepository.create({
            name: dto.name,
            email: dto.email,
            passwordHash,
            encryptionSalt
        })

        await this.usersRepository.save(user);

        return { message: 'User registered successfully' };
    }

    async login(dto: LoginDto, ipAddress: string, userAgent: string) {
        const user = await this.usersRepository.findOne({ where: { email: dto.email } })

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash)

        if (!isPasswordValid) {
            await this.auditLogService.log({
                userId: user.id,
                action: AuditAction.LOGIN_FAILED,
                ipAddress,
                userAgent
            })

            throw new UnauthorizedException('Invalid email or password');
        }

        const token = crypto.randomBytes(32).toString('hex');
        const tokenHash = crypto.createHash('sha256').update(token).digest('hex')

        const expiresAt = new Date()
        
        expiresAt.setDate(expiresAt.getDate() + 7)

        const session = this.sessionsRepository.create({
            userId: user.id,
            tokenHash,
            ipAddress,
            userAgent,
            expiresAt,
          });

        await this.sessionsRepository.save(session)
        await this.auditLogService.log({
            userId: user.id,
            action: AuditAction.LOGIN,
            entityType: AuditEntity.SESSION,
            entityId: session.id,
            ipAddress,
            userAgent
        })

        await this.usersRepository.update(user.id, {
            lastLoginAt: new Date(),
        });

        return {
            token,
            expiresAt,
            encryptionSalt: user.encryptionSalt,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        }
    }

    async logout(sessionId: string, userId: string) {
        const result = await this.sessionsRepository.delete({ id: sessionId, userId: userId });
        if (result.affected === 0) {
            throw new UnauthorizedException('Session not found');
        }

        await this.auditLogService.log({
            userId,
            action: AuditAction.LOGOUT,
            entityType: AuditEntity.SESSION,
            entityId: sessionId,
            ipAddress: '',
            userAgent: ''
        })
        return { message: 'User logged out successfully' }
    }

    async getSessions(userId: string) {
        return await this.sessionsRepository.find({
            where: {
                userId,
                expiresAt: MoreThan(new Date())
            },
            select: ['id', 'createdAt', 'expiresAt', 'ipAddress', 'userAgent'],
            order: { createdAt: 'DESC' }
        })
    }

    async deleteSession(userId: string, sessionId: string) {
        const result = await this.sessionsRepository.delete({
            id: sessionId,
            userId
        })

        if (result.affected === 0) {
            throw new NotFoundException('Session not found')
        }

        await this.auditLogService.log({
            userId,
            action: AuditAction.LOGOUT,
            entityType: AuditEntity.SESSION,
            entityId: sessionId,
            ipAddress: '',
            userAgent: ''
        })

        return { message: 'Session deleted successfully' }
    }

    async logoutAll(userId: string) {
        await this.sessionsRepository.delete({ userId })
    }
}
