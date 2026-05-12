import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../users/user.entity";
import { Session } from "../sessions/session.entity";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuditLogModule } from "../audit-log/audit-log.module";

@Module({
    imports: [TypeOrmModule.forFeature([User, Session]), AuditLogModule],
    controllers: [AuthController],
    providers: [AuthService],
    exports: [AuthService]
})

export class AuthModule {}