import { BadGatewayException, BadRequestException, Inject, Injectable } from '@nestjs/common';
import { DrizzleAsyncProvider } from 'src/db/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

import * as sc from '../../db/schema';
import { CreateUserDto } from './dto/create-user.dto';
import { eq } from 'drizzle-orm';

@Injectable()
export class UserService {
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<typeof sc>,
  ) {}

  async getAllUsers() {
    return await this.db.select().from(sc.usersTable);
  }

  async createUser(dto: CreateUserDto): Promise<CreateUserDto> {
   const [existingUser] = await this.db
    .select()
    .from(sc.usersTable)
    .where(eq(sc.usersTable.email, dto.email))
    .limit(1);

  if (existingUser) {
    throw new BadRequestException('User already exists');
  }

  const [newUser] = await this.db
    .insert(sc.usersTable)
    .values({
      email: dto.email,
      name: dto.name,
      password: dto.password,
    })
    .returning();

  return newUser;
  }
}
