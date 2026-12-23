import { Injectable } from '@nestjs/common';
import { ApplicationsRepository } from './appliccation.repository';
import { Application } from './application.types';
import { TasksRepository } from '../tasks/tasks.repository'; // Vérifiez le chemin de votre dossier tasks
import {
  TaskNotFoundError,
  TaskNotOpenError,
  CannotApplyToOwnTaskError,
  AlreadyAppliedError,
} from '../common/domain.errors';
@Injectable()
export class ApplicationsService {
 constructor(
 private readonly applications: ApplicationsRepository,
 private readonly tasks: TasksRepository,
 ) {}
 async apply(taskId: string, collaboratorId: string, message?: string): Promise<Application> {
 const task = await this.tasks.findById(taskId);
 if (!task) throw new TaskNotFoundError(taskId);
 if (task.status !== "published") throw new TaskNotOpenError(taskId);
 if (task.delegatorId === collaboratorId) throw new CannotApplyToOwnTaskError();
 const existing = await this.applications.findByTaskAndCollaborator(taskId, collaboratorId);
 if (existing) throw new AlreadyAppliedError();
 return this.applications.create({ taskId, collaboratorId, message });
 }
}
