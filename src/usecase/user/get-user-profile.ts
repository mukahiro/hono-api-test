import type { Actor } from "../../domain/entities/actor.js";
import { UserPolicy } from "../../domain/policies/user-policy.js";
import type { IUserRepository } from "../../domain/repositories/user-repository.js";

/**
 * ユーザー情報を取得するユースケースクラス
 */
export class GetUserProfileUseCase {
  constructor(private userRepository: IUserRepository) {}

  /**
   * ユースケースの実行
   * @param actor アクター
   * @param targetUserId ターゲットのユーザーID
   * @returns 取得したユーザーデータ
   */
  async execute(actor: Actor, targetUserId: string) {
    //　リソースの取得
    const targetUser = await this.userRepository.findById(targetUserId);
    if (!targetUser)
      throw new Error("ユーザーが見つかりませんでした");

    // 認可
    const policy = new UserPolicy(actor, targetUser);
    if (!policy.canRead())
      throw new Error('閲覧権限がありません');

    // 返却
    return {
      id: targetUser.id,
      name: targetUser.name,
      email: targetUser.email,
    };
  }
}