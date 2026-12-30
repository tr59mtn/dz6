import { Injectable } from '@nestjs/common';

export interface Item {
  id: number;
  title: string;
}

@Injectable()
export class ItemsService {
  private items: Item[] = [];
  private nextId = 1;

  findAll(): Item[] {
    return this.items;
  }

  create(title: string): Item {
    const item: Item = {
      id: this.nextId++,
      title: title.trim(),
    };
    this.items.push(item);
    return item;
  }
}