import { Hono } from "hono";
import type { HonoEnv } from "../hono-env.js";
import { auth } from "../../infrastructure/auth/better-auth.js";

/**
 * 各ユースケースの呼び出しを行う認証コントローラークラス
 */
export class AuthController {
  public handler: Hono<HonoEnv>;

  constructor() {
  this.handler = new Hono<HonoEnv>();
  
    this.handler.on(["POST", "GET"], "/**", (c) => {
        return auth.handler(c.req.raw);
    });
  }
}