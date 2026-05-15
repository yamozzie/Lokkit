import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import type { Request, Response } from 'express';
import { CurrentSession, CurrentUser } from './decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { Session } from '../sessions/session.entity';
import { AuthGuard } from './guards/auth.guard';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Public()
    @Post('register')
    async register(@Body() dto: RegisterDto) {
        return await this.authService.register(dto)
    }

    @Public()
    @Post('login')
    async login(@Body() dto: LoginDto, 
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response 
    ) {
        const ipAddress = req.ip || ''
        const userAgent = req.headers['user-agent'] || ''

        const result = await this.authService.login(dto, ipAddress, userAgent)

        res.cookie('session_token', result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            expires: result.expiresAt
        })

        return { 
            message: 'User logged in successfully',
            user: result.user,
            encryptionSalt: result.encryptionSalt
        };
    }

    @Post('logout')
    @UseGuards(AuthGuard)
    async logout(
        @CurrentUser() user: User,
        @CurrentSession() session: Session,
        @Res({ passthrough: true }) res: Response
    ) {
        await this.authService.logout(session.id, user.id)
        res.clearCookie('session_token')
    }
    
    @Get('me')
    @UseGuards(AuthGuard)
    async me(
        @CurrentUser() user: User
    ) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            lastLoginAt: user.lastLoginAt
        }
    }

    @Get('sessions')
    async sessions(
        @CurrentUser() user: User
    ) {
        return this.authService.getSessions(user.id)
    }

    @Delete('sessions/:id')
    async deleteSession(
        @CurrentSession() user: User,
        @Param('id', ParseUUIDPipe) id: string
    ) {
        return this.authService.deleteSession(user.id, id)
    }

    @Post('logout-all')
    @UseGuards(AuthGuard)
    async logoutAll(
        @CurrentUser() user: User,
        @Res({ passthrough: true }) res: Response
    ) {
        await this.authService.logoutAll(user.id)
        res.clearCookie('session_token')
    }
}
