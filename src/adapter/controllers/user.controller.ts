import type { Context } from 'hono';
import { GetUserProfileUseCase } from "../../application/usecases/user/get-user-profile.js";

/**
 * 各ユースケースの呼び出しを行うユーザーコントローラークラス
 */
export class UserController {
  constructor(
    private getUserProfileUseCase: GetUserProfileUseCase,
  ) {}

  // ユーザー取得のユースケース
  async getProfile(c: Context) {
    const targetId = c.req.param("id");
    const actor = c.get("actor");
    // バリデーション（今回は簡易的な実装）
    if (typeof(targetId) != "string") {
      return c.json({ error: "invailed parameter" }, 400);
    }
    const profile = await this.getUserProfileUseCase.execute(actor, targetId);
    return c.json(profile);
  }

  // ユーザー編集のユースケース
  // async editProfile(c: Context) {}
}