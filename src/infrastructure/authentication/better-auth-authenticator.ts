// src/infrastructure/auth/better-auth-authenticator.ts
import type { AuthenticationInterface } from "../../application/ports/authentication.interface.js";
import type { Actor } from "../../domain/entities/actor.entity.js";
import { auth } from "./better-auth.js"; // betterAuth({ ... }) の設定ファイル

export class BetterAuthAuthenticator implements AuthenticationInterface {
  /**
   * better-auth を使用してリクエストから Actor を取得する
   */
  async authenticate(request: Request): Promise<Actor | null> {
    // better-auth の API を叩いてセッションを確認
    // 内部で Cookie や Authorization ヘッダーを自動的に検証します
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session || !session.user) {
      return null;
    }

    // better-auth の User 型から ドメインの Actor 型へ変換
    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      companyId: "2",
      role: ""
      // その他 Actor エンティティに必要なプロパティをマッピング
    } as Actor;
  }
}