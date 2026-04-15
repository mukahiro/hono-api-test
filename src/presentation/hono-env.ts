import type { Actor } from '../domain/entities/actor.js';

// Honoの環境設定
export type HonoEnv = {
  // リクエスト内で使える変数の定義
  Variables: {
    actor: Actor;
  };
};