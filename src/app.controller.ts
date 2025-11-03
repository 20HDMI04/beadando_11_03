import {
  Controller,
  Get,
  Post,
  Render,
  Body,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';

export interface FormDataDTO {
  name: string;
  email: string;
  dateLocal: string;
  guests: string;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    let errors: string[] = [];
    const body: FormDataDTO = {
      name: '',
      email: '',
      dateLocal: '',
      guests: '',
    };
    return { errors, data: body };
  }

  @Get('success')
  @Render('success')
  getSuccess() {
    return {};
  }

  @Post('submit')
  async handleSubmit(@Body() body: FormDataDTO, @Res() response: Response) {
    let errors: string[] = [];
    let guests: number = parseInt(body.guests);
    if (!body.name) {
      errors.push('Name is required');
    }
    if (!body.email) {
      errors.push('Email is required');
    }
    if (!body.dateLocal) {
      errors.push('Date is required');
    }
    if (!body.guests) {
      errors.push('Number of guests is required');
    }
    if (guests < 1 || guests > 10) {
      errors.push('Number of guests must be between 1 and 10');
    }
    if (!/^\w+@\w+\.\w+$/.test(body.email)) {
      errors.push('Email format is invalid');
    }
    if (errors.length > 0) {
      console.log('Validation errors:', { errors: errors, data: body });
      response
        .status(HttpStatus.BAD_REQUEST)
        .render('index', { errors: errors, data: body });
    } else {
      await this.appService.saveFormData(body, guests);
      response.redirect('/success');
    }
    return { message: 'Form submitted successfully!', data: body };
  }
}
