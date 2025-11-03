import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { parse } from 'node:path';
import type { FormDataDTO as FormData } from './app.controller';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async saveFormData(data: FormData, guests: number) {
    await this.prisma.formData.create({
      data: {
        name: data.name,
        email: data.email,
        dateLocal: data.dateLocal,
        guests: guests,
      },
    });
  }
}
