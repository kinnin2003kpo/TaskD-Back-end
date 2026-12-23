import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { PG_POOL } from '../database/database.module'; // Vérifiez le chemin exact vers PG_POOL
import { Application, NewApplication } from './application.types'; 
type ApplicationRow = { id: string; task_id: string; collaborator_id: string; status: string; 
created_at: Date };
@Injectable()
export class ApplicationsRepository {
 constructor(@Inject(PG_POOL) private readonly pool: Pool) {}
 async findByTaskAndCollaborator(taskId: string, collaboratorId: string): Promise<Application | 
null> {
 const { rows } = await this.pool.query<ApplicationRow>(
 `SELECT id, task_id, collaborator_id, status, created_at
 FROM offer.applications
 WHERE task_id = $1 AND collaborator_id = $2`,
 [taskId, collaboratorId],
 );
 return rows[0] ? toApplication(rows[0]) : null;
 }
 async create(input: NewApplication): Promise<Application> {
 const { rows } = await this.pool.query<ApplicationRow>(
 `INSERT INTO offer.applications (task_id, collaborator_id, message, status)
 VALUES ($1, $2, $3, 'pending')
 RETURNING id, task_id, collaborator_id, status, created_at`,
 [input.taskId, input.collaboratorId, input.message ?? null],
 );
 return toApplication(rows[0]!);
 }
}
function toApplication(row: ApplicationRow): Application {
 return {
 id: row.id,
 taskId: row.task_id,
 collaboratorId: row.collaborator_id,
 status: row.status as Application["status"],
 createdAt: row.created_at,
 };
}