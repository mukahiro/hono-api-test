import type { User } from "../entities/user.js";

/**
 * ユーザーリポジトリのインターフェイス
 */
export interface IUserRepository {
  findById(id: string): Promise<User | null>;
}