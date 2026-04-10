import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ClassifyService } from './classify.service';

@Controller('api/classify')
export class ClassifyController {
  constructor(private readonly classifyService: ClassifyService) {}

  @Get()
  async classifyName(@Query('name') name: string) {
    if (!name || name.trim() === '') {
      throw new BadRequestException({
        status: 'error',
        message: 'Name query parameter is required',
      });
    }

    name = name.trim().toLowerCase();

    const isValidName = /^[a-zA-Z]+$/.test(name);

    if (!isValidName) {
      throw new UnprocessableEntityException({
        status: 'error',
        message: 'Name must be a string',
      });
    }

    return this.classifyService.classify(name);
  }
}
