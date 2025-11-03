import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const isProduction = process.env.NODE_ENV === 'production';
  const viewsPath = isProduction
    ? join(__dirname, '..', 'views')
    : join(process.cwd(), 'views');
  const publicPath = isProduction
    ? join(__dirname, '..', 'public')
    : join(process.cwd(), 'public');

  app.useStaticAssets(publicPath);
  app.setBaseViewsDir(viewsPath);

  app.setViewEngine('ejs');

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
