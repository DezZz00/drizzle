import { Inject, Injectable } from '@nestjs/common';
import { DrizzleAsyncProvider } from 'src/db/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

import * as sc from '../../db/schema';

@Injectable()
export class UserService {
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<typeof sc>,
  ) {}

  async getAllUsers() {
    return await this.db.select().from(sc.usersTable);
  }

  async createUser() {
    
  }
}
