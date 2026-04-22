import { UserRepository } from '../../adapter/repositories/user-repository.js';
import { GetUserProfileUseCase } from '../../application/usecases/user/get-user-profile.js';
import { UserController } from '../../adapter/controllers/user.controller.js';

/**
 * ユーザーに関する依存性の注入を行う
 * @returns ユーザーコントローラー
 */
export const createUserModule = () => {

    const userRepository = new UserRepository();
    const getUserProfileUseCase = new GetUserProfileUseCase(userRepository);
    const userController = new UserController(getUserProfileUseCase);

    return userController;
};