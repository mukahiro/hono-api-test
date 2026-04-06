import type { User } from "../entities/user.js";

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
}