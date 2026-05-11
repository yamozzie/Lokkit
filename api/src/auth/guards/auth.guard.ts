// src/auth/guards/auth.guard.ts
import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository, MoreThan } from 'typeorm';
  import { Session } from '../../sessions/session.entity';
  import * as bcrypt from 'bcrypt';
  
  @Injectable()
  export class AuthGuard implements CanActivate {
    constructor(
      @InjectRepository(Session)
      private sessionsRepository: Repository<Session>,
    ) {}
  
    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest();
      const token = request.cookies?.session_token;
  
      if (!token) {
        throw new UnauthorizedException('Authorization required');
      }
  
      const sessions = await this.sessionsRepository.find({
        where: {
          expiresAt: MoreThan(new Date()),
        },
        relations: ['user'],
      });
  
      let validSession: Session | null = null;
      for (const session of sessions) {
        const isValid = await bcrypt.compare(token, session.tokenHash);
        if (isValid) {
          validSession = session;
          break;
        }
      }
  
      if (!validSession) {
        throw new UnauthorizedException('Session is invalid or expired');
      }
  
      request.user = validSession.user;
      request.session = validSession;
  
      return true;
    }
  }