import type { Actor } from '../entities/actor.js';

/**
 * 認証クラスのインターフェイス
 */
export interface Authenticator {
  authenticate(request: Request): Promise<Actor | null>;
}