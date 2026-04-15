import { Hono } from "hono";
import { serve } from '@hono/node-server'
import { logger } from "hono/logger";
import { prettyJSON } from "hono/pretty-json";

import { ClerkAuthenticator } from "./infrastructure/auth/clerk-authenticator.js";
import { UserRepository } from "./infrastructure/repositories/user-repository.js";

import { createAuthGuard } from "./presentation/middlewares/auth-guard.js";
import { UserController } from "./presentation/controllers/user-controller.js";
import type { HonoEnv } from './presentation/hono-env.js';

// Hono アプリの初期化
const app = new Hono<HonoEnv>();

// 各ミドルウェアの有効化
app.use("*", logger());
app.use("*", prettyJSON());

// 認証ゲートキーパーの生成
const authenticator = new ClerkAuthenticator();
const authGuard = createAuthGuard(authenticator);

// 認証ミドルウェアの有効化
// ここで指定したパスではミドルウェアとして設定した認証機能が有効になる
app.use("/api/*", authGuard);

// サーバの起動チェック用のルートページ
app.get("/", async (c) => {
  return c.json({
    message: 'It works!',
  })
});

// ユーザーのエンドポイント
const userRepository = new UserRepository();
const userController = new UserController(userRepository);
app.route("/api/users", userController.handler);

// プロジェクトのエンドポイント
/* 実装のイメージ (未実装)
const projectRepository = new ProjectRepository();
const projectController = new ProjectController(projectRepository);
app.route("/api/project", projectController.handler);
*/

// エラー時の処理
app.onError((err, c) => {
  console.error(`${err}`);
  
  if (err.name === "ForbiddenError") {
    return c.json({ error: "Forbidden", message: err.message }, 403);
  }
  
  return c.json({ error: "Internal Server Error", message: err.message }, 500);
});

// サーバーをlocalhostのポート3000で建てる
serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})