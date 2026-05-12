import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../../users/user.entity";
import { Session } from "../../sessions/session.entity";
import { AuthController } from "../auth.controller";
import { AuthService } from "../auth.service";
import { AuthGuard } from "./auth.guard";

@Module({
    imports: [TypeOrmModule.forFeature([User, Session])],
    controllers: [AuthController],
    providers: [AuthService, AuthGuard],
    exports: [AuthGuard]
})
export class AuthModule {} 
