import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersRepository {
  private users = [{ id: 1, nom: 'Test', email: 'test@test.com' }];

  findAll() {
    return this.users;
  }

  findById(id: number) {
    return this.users.find((u) => u.id === id) ?? null;
  }
}