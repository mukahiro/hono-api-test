import { eq } from "drizzle-orm";
import { db } from "../../infrastructure/database/client.js";
import { user } from "../../infrastructure/database/schema.js";
import type { UserRepositoryInterface } from "../../application/ports/user-repository.interface.js";

/**
 * ユーザーリポジトリの実装
 */
export class UserRepository implements UserRepositoryInterface {

  /**
   * IDを用いてユーザー情報を取得する
   * @param id ユーザID
   * @returns 取得したユーザー情報
   */
  async findById(id: string) {
    const result = await db.select()
      .from(user)
      .where(eq(user.id, id))
      .limit(1);
    
    return result[0] || null;
  }
}