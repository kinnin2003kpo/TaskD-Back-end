import { Body, Controller, Get, Post } from '@nestjs/common';
import { PostulerService } from './postuler.service';

@Controller('postuler')
export class PostulerController {
  constructor(private readonly service: PostulerService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}