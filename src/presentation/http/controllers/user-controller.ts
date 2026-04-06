import { Hono } from "hono";
import { GetUserProfileUseCase } from "../../../usecase/user/get-user-profile.js";
import type { IUserRepository } from "../../../domain/repositories/user-repository.js";

export class UserRoute {
  public handler: Hono;

  constructor(userRepository: IUserRepository) {
    this.handler = new Hono();

    this.handler.get("/:id", async (c) => {
      const targetId = c.req.param("id");
      const authUser = c.get("user");

      const useCase = new GetUserProfileUseCase(userRepository);

      try {
        const profile = await useCase.execute(targetId);
        return c.json(profile);
      } catch (error: any) {
        return c.json({ error: error.message }, 404);
      }
    });
  }
}