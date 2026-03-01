import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import * as jwt from 'jsonwebtoken';
import { IS_PUBLIC_KEY } from 'src/common/constants';
import { ConfigService } from '@nestjs/config';
import { EnvConfig } from 'src/config/env.config';

export interface JwtPayload {
    subb: string;
    email: string;
    role: string;
    iat: number;
    exp: number;
}

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly configService: ConfigService<EnvConfig>,
    ) {}

    canActivate(context: ExecutionContext): boolean {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) return true;

        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers['authorization'];
        if (!authHeader) throw new UnauthorizedException('Missing Authorization header');

        const token = authHeader.slice(7); 
        try {
            const decoded = jwt.verify(
                token,
                this.configService.get('JWT_ACCESS_SECRET'),
            ) as JwtPayload;
            request.user = decoded;
            return true;
        } catch (err) {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }
}