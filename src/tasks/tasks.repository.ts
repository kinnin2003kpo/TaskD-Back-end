import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { PG_POOL } from '../database/database.module';

export type Task = {
  id: string;
  status: string;
  delegatorId: string;
};

@Injectable()
export class TasksRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findById(id: string): Promise<Task | null> {
    const res = await this.pool.query(
      'SELECT id, status, delegator_id AS "delegatorId" FROM tasks WHERE id = $1',
      [id],
       );
    return res.rows[0] ?? null;
  }
}