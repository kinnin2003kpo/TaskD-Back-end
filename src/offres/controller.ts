import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OffresService } from './offres.service';

@Controller('offres')
export class OffresController {
  constructor(private readonly service: OffresService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}