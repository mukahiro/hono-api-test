import { createMiddleware } from 'hono/factory';
import type { Authenticator } from '../../domain/auth/authenticator.js';
import type { HonoEnv } from '../hono-env.js';

// ミドルウェアとして認証機能を設定
export const createAuthGuard = (authenticator: Authenticator) => {
  return createMiddleware<HonoEnv>(async (c, next) => {
    // 認証を行う
    const actor = await authenticator.authenticate(c.req.raw);
    if (!actor)
      return c.json({ error: "Unauthorized" }, 401);

    // リクエスト内の変数にActor情報をセットする
    c.set('actor', actor);
    await next();
  });
};