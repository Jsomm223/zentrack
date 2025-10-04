import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from './common/validation.pipe';
import { LoggerService } from './common/logger.service';
import helmet from 'helmet';
import * as dotenv from 'dotenv'; // Import dotenv

dotenv.config(); // Load .env file

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.use(helmet());
  app.enableCors();
  app.useLogger(app.get(LoggerService));
  await app.listen(3000);
}
bootstrap();