import { eq } from "drizzle-orm";
import { db } from "../db/client.js";
import { users } from "../db/schema.js";
import type { IUserRepository } from "../../domain/repositories/user-repository.js";

export class UserRepository implements IUserRepository {
  async findById(id: string) {
    const result = await db.select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    
    return result[0] || null;
  }
}