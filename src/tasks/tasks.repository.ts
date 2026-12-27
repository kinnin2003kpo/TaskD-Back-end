import { Injectable } from '@nestjs/common';
import { Task } from '../interfaces/task';

@Injectable()
export class TasksRepository {
  private tasks: Task[] = [
    { id: '1', status: 'todo', delegatorId: '1' },
    { id: '2', status: 'done', delegatorId: '1' },
  ];

  findAll(): Task[] {
    return this.tasks;
  }

  findById(id: string): Task | null {
    return this.tasks.find((t) => t.id === id) ?? null;
  }
}