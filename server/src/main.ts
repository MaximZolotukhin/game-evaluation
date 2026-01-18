import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { getConnectionToken } from '@nestjs/mongoose'; // Для проверки статуса подключения к MongoDB
import { Connection, ConnectionStates } from 'mongoose'; // Для проверки статуса подключения к MongoDB

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  // Включить CORS
  app.enableCors({
    origin: true, // или укажи конкретные домены ['http://localhost:3000']
    credentials: true,
  });

  // Настройка Swagger
  const config = new DocumentBuilder()
    .setTitle('Game Evaluation API')
    .setDescription('API для оценки игр')
    .setVersion('1.0')
    .addTag('games')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3007);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`Swagger documentation: ${await app.getUrl()}/api`);

  // Получаем connection через DI
  const connection = app.get<Connection>(getConnectionToken());

  // Проверяем статус подключения
  const status = connection.readyState;
  if (status === ConnectionStates.connected) {
    // 1 = connected
    console.log('✅ MongoDB подключена');
    console.log(`   База данных: ${connection.db?.databaseName}`);
  } else {
    console.log(
      `⚠️ MongoDB статус: ${status} (0=disconnected, 1=connected, 2=connecting)`,
    );
  }
}

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
