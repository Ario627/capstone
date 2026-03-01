import {z} from 'zod';

export const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    API_PREFIX: z.string().default('api/v1'),
    FRONTEND_URL: z.url(),

    DATABASE_URL: z.string().min(10),
    DIRECT_DATABASE_URL: z.string().min(10),

    SUPABASE_URL: z.url(),
    SUPABASE_ANON_KEY: z.string().min(20),
    SUPABASE_SERVICE_KEY: z.string().min(20),

    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),
    JWT_ACCESS_EXPIRY: z.string().default('15m'),
    JWT_REFRESH_EXPIRY: z.string().default('7d'),

    REDIS_URL: z.string().min(5),

    GEMINI_API_KEY: z.string().optional().default(''),
    OPENAI_API_KEY: z.string().optional().default(''),

    PAYMENT_WEBHOOK_SECRET: z.string().min(16),
    TFL_HASH_SECRET: z.string().min(32),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function validate(): EnvConfig {
    const parsed = envSchema.safeParse(process.env);
    if (!parsed.success) {
        console.error('Environment variable validation failed');
        process.exit(1);
    }
    return parsed.data;
}