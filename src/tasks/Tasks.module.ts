import { Module } from '@nestjs/common';
import { TasksController } from './controller';
import { TasksRepository } from './tasks.repository';

@Module({
  controllers: [TasksController],
  providers: [TasksRepository],
  exports: [TasksRepository],
})
export class TasksModule {}