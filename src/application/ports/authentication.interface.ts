import type { Actor } from '../../domain/entities/actor.entity.js';

/**
 * 認証クラスのインターフェイス
 */
export interface AuthenticationInterface {
  authenticate(request: Request): Promise<Actor | null>;
}