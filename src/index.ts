import { Hono } from "hono";
import { serve } from '@hono/node-server'
import { logger } from "hono/logger";
import { prettyJSON } from "hono/pretty-json";

import { ClerkAuthenticator } from "./infrastructure/auth/clerk-authenticator.js";
import { UserRepository } from "./infrastructure/repositories/user-repository.js";

import { createAuthGuard } from "./presentation/http/middlewares/auth-guard.js";
import { UserRoute } from "./presentation/http/controllers/user-controller.js";

// Hono アプリの初期化
const app = new Hono();

app.use("*", logger());
app.use("*", prettyJSON());

// 認証ゲートキーパーの生成
const authenticator = new ClerkAuthenticator();
const authGuard = createAuthGuard(authenticator);

const userRepository = new UserRepository();

// 認証が必要なパス
app.use("/api/*", authGuard);

app.get("/", async (c) => {
  return c.json({
    message: 'It works!',
  })
});

const userRoute = new UserRoute(userRepository); 
app.route("/api/users", userRoute.handler);

app.onError((err, c) => {
  console.error(`${err}`);
  
  if (err.name === "ForbiddenError") {
    return c.json({ error: "Forbidden", message: err.message }, 403);
  }
  
  return c.json({ error: "Internal Server Error", message: err.message }, 500);
});

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})