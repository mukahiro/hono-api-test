import type { Actor } from '../entities/actor.entity.js';
import type { User } from '../entities/user.entity.js';

/**
 * ユーザー関連の認可に関するポリシーを定義したクラス
 */
export class UserPolicy {
  constructor(
    private readonly actor: Actor,
    private readonly resource: User
  ) {}

  /**
   * ユーザー詳細情報を取得できるか
   */
  canRead(): boolean {
    if (this.actor.role === 'ADMIN') return true;
    return this.actor.id === this.resource.id;
  }

  /**
   * 編集できるかなどの他のルールもここに集約できる
   */
  canUpdate(): boolean {
    return this.actor.id === this.resource.id;
  }
}