import { createApp, serveApp } from "./infrastructure/frameworks/hono.js";
import { setUserRoutes } from "../src/infrastructure/frameworks/routes/user.routes.js";
import { UserRepository } from "./adapter/repositories/user-repository.js";
import { UserController } from "./adapter/controllers/user.controller.js";
import { GetUserProfileUseCase } from "./application/usecases/user/get-user-profile.js";

// Hono アプリの初期化
const app = createApp();

// 各種DI
const userRepository = new UserRepository();
const getUserProfileUseCase = new GetUserProfileUseCase(userRepository);
const userController = new UserController(getUserProfileUseCase);

// ユーザーコントローラーのルーター設定
setUserRoutes(app, userController);

// サーバーの起動
serveApp(app);