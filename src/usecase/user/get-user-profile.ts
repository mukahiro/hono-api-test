import type { IUserRepository } from "../../domain/repositories/user-repository.js";

export class GetUserProfileUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string) {
    const userData = await this.userRepository.findById(userId);

    if (!userData) {
      throw new Error("ユーザーが見つかりませんでした");
    }

    return {
      id: userData.id,
      name: userData.name,
      email: userData.email,
    };
  }
}