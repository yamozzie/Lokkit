import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Session } from '../../sessions/session.entity';
import * as crypto from 'crypto'

import { User } from '../../users/user.entity';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
  
  @Injectable()
  export class AuthGuard implements CanActivate {
    constructor(
      private reflector: Reflector,

      @InjectRepository(Session)
      private sessionsRepository: Repository<Session>,

      @InjectRepository(User)
      private userRepository: Repository<User>,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
      const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
        context.getHandler(),
        context.getClass()
      ]);

      if (isPublic) return true;

      const req = context.switchToHttp().getRequest();

      const token = req.cookies?.['session_token']
      console.log(token)
      console.log(req)
      if (!token) {
        throw new UnauthorizedException('Authorization required')
      }

      const tokenHash = crypto.createHash('sha256').update(token).digest('hex')

      const session = await this.sessionsRepository.findOne({
        where: {
          tokenHash,
          expiresAt: MoreThan(new Date())
        }
      })

      if (!session) {
        throw new UnauthorizedException('Authorization required')
      }

      const user = await this.userRepository.findOne({
        where: { id: session.userId }
      })

      if (!user) {
        throw new UnauthorizedException('Authorization required')
      }

      req['user'] = user
      req['session'] = session

      return true
    }
  }