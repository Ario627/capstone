import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
    Logger
} from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const reply = ctx.getResponse<FastifyReply>();
        const request = ctx.getRequest<FastifyRequest>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';
        let error: Record<string, unknown> | undefined;

        if(exception instanceof HttpException) {
            status = exception.getStatus();
            const response = exception.getResponse();
            if(typeof response === 'object' && response !== null) {
                const res = response as Record<string, unknown>;
                message = (res['message'] as string) || message;
                error = res['error'] as Record<string, unknown> | undefined;
            }
        } else if(exception instanceof Error) {
            this.logger.error(`Unhandled exception: ${exception.message}`, exception.stack);
        }
        
        const body = {
            statusCode: status,
            message,
            ...(error ? { error } : {}),
            timestamp: new Date().toISOString(),
            path: request.url,
        };
        reply.status(status).send(body);
    }
}