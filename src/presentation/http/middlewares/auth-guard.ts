import { createMiddleware } from 'hono/factory';
import type { Authenticator } from '../../../domain/auth/authenticator.js';

// 認証器を引数に取る高階関数にする
export const createAuthGuard = (authenticator: Authenticator) => {
  return createMiddleware(async (c, next) => {
    const user = await authenticator.authenticate(c.req.raw);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    c.set('user', user);
    await next();
  });
};