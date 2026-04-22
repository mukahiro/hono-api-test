import type { Actor } from '../../domain/entities/actor.entity.js';

// Honoの環境設定
export type Env = {
  // リクエスト内で使える変数の定義
  Variables: {
    actor: Actor;
  };
};