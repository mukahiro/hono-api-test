import { createApp, serveApp } from "./infrastructure/frameworks/hono.js";
import { setUserRoutes } from "./infrastructure/frameworks/routes/user.routes.js";
import { createUserModule } from "./infrastructure/di/user-module.js";

// Hono アプリの初期化
const app = createApp();

// 各種DI
const userController = createUserModule();

// ユーザーコントローラーのルーター設定
setUserRoutes(app, userController);

// サーバーの起動
serveApp(app);