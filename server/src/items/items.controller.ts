import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  getItems() {
    return this.itemsService.findAll();
  }

  @Post()
  createItem(@Body() body: { title?: string }) {
    if (!body || typeof body.title !== 'string' || body.title.trim() === '') {
      throw new BadRequestException('Название фильма не может быть пустым');
    }
    return this.itemsService.create(body.title);
  }
}