import { Hono } from 'hono';
import { serve } from '@hono/node-server'
import { createMiddleware } from 'hono/factory';
import { logger } from 'hono/logger';
import { prettyJSON } from "hono/pretty-json";
import type { Env } from './hono.env.js';
import { auth } from "../authentication/better-auth.js";
import { BetterAuthAuthenticator } from "../authentication/better-auth-authenticator.js";

/**
 * Hono インスタンスを生成する
 * @returns Hono App
 */
export const createApp = () => {
    const app = new Hono<Env>();

    // 各ミドルウェアの有効化
    app.use("*", logger());
    app.use("*", prettyJSON());

    // 認証(better-auth)のエンドポイント
    app.on(["POST", "GET"], "/api/auth/**", (c) => {
        return auth.handler(c.req.raw);
    });

    // 認証ミドルウェアの有効化
    const authenticator = new BetterAuthAuthenticator();
    const authGuard = createMiddleware<Env>(async (c, next) => {
        // 認証を行う
        const actor = await authenticator.authenticate(c.req.raw);
        if (!actor)
          return c.json({ error: "Unauthorized" }, 401);
    
        // リクエスト内の変数にActor情報をセットする
        c.set('actor', actor);
        await next();
      });
    app.use("/api/*", authGuard);

    // サーバの起動チェック用のルートページ
    app.get("/", async (c) => {
      return c.json({
        message: 'It works!',
      })
    });

    // エラーハンドリング
    app.onError((err, c) => {
        console.error(`${err}`);
        
        if (err.name === "ForbiddenError") {
            return c.json({ error: "Forbidden", message: err.message }, 403);
        }
        
        return c.json({ error: "Internal Server Error", message: err.message }, 500);
    });

    return app;
};

/**
 * Hono のサーバーを起動する
 * @param app Hono App
 */
export const serveApp = (app: Hono<Env>) => {
    serve({
        fetch: app.fetch,
        port: 3000
    }, (info) => {
        console.log(`Server is running on http://localhost:${info.port}`)
    });
}