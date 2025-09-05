import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {AuthenticationMiddleware} from "./middleware/authentication.middleware";
import {AuthGuard} from "./Guard/auth.guard";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
