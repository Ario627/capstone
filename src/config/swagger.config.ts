import { DocumentBuilder } from "@nestjs/swagger";

export const swaggerConfig = new DocumentBuilder()
  .setTitle('FinGrow API')
  .setDescription(
    'FinGrow – Zero-Trust Fintech Backend for Gen Z & UMKM Indonesia. ' +
    'All financial data is hashed & audited via Trustless Finance Layer (TFL).',
  )
  .setVersion('1.0.0')
  .addBearerAuth(
    {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Access token (15 min TTL)',
    },
    'access-token',
  )
  .addTag('Auth', 'Authentication & authorization')
  .addTag('Users', 'User profile management')
  .addTag('Transactions', 'Financial transactions (TFL-hashed)')
  .addTag('UMKM', 'Business management for UMKM')
  .addTag('Finance', 'Personal finance: budgets, goals, dashboard')
  .addTag('Payments', 'Digital payment simulation')
  .addTag('Business Plans', 'Business planning & projections')
  .addTag('AI', 'AI consultation & narrative reports')
  .addTag('Education', 'Financial literacy modules & quizzes')
  .addTag('TFL', 'Trustless Finance Layer verification')
  .addTag('Audit', 'Audit logs (admin)')
  .build();