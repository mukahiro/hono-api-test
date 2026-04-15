import { Hono } from "hono";
import { GetUserProfileUseCase } from "../../usecase/user/get-user-profile.js";
import type { IUserRepository } from "../../domain/repositories/user-repository.js";
import type { HonoEnv } from "../hono-env.js";

/**
 * 各ユースケースの呼び出しを行うユーザーコントローラークラス
 */
export class UserController {
  public handler: Hono<HonoEnv>;

  constructor(userRepository: IUserRepository) {
  this.handler = new Hono<HonoEnv>();

    // ユーザー取得のエンドポイント
    this.handler.get("/:id", async (c) => {
      const targetId = c.req.param("id");
      const actor = c.get("actor"); // リクエスト内の変数からアクターを取得
      
      // ユースケースのインスタンスを生成して実行
      const useCase = new GetUserProfileUseCase(userRepository);
      try {
        const profile = await useCase.execute(actor, targetId);
        return c.json(profile);
      } catch (error: any) {
        return c.json({ error: error.message }, 404);
      }
    });

    // ユーザー作成のエンドポイント
    this.handler.post("/:id", async (c) => {
      // ユースケースを呼び出す
    });
    
    // ユーザー編集のエンドポイント
    this.handler.put("/:id", async (c) => {
      // ユースケースを呼び出す
    });
    
    // ユーザー削除のエンドポイント
    this.handler.delete("/:id", async (c) => {
      // ユースケースを呼び出す
    });
  }
}