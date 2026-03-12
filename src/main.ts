import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS - 允許 Vue 前端連線
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:4173'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
  });

  // 全域 DTO 驗證
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // API 前綴
  app.setGlobalPrefix('api');

  // Swagger 文件
  const config = new DocumentBuilder()
    .setTitle('Fit Track API')
    .setDescription('健身追蹤應用程式 API')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Application running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
  console.log(
    `Swagger docs: http://localhost:${process.env.PORT ?? 3000}/docs`,
  );
}
bootstrap();
