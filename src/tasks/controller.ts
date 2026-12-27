import { Controller, Get, Param } from '@nestjs/common';
import { TasksRepository } from './tasks.repository';

@Controller('tasks')
export class TasksController {
  constructor(private readonly repo: TasksRepository) {}

  @Get()
  findAll() {
    return this.repo.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.repo.findById(id);
  }
}