import type { User } from "../../domain/entities/user.entity.js";

/**
 * ユーザーリポジトリのインターフェイス
 */
export interface UserRepositoryInterface {
  findById(id: string): Promise<User | null>;
}