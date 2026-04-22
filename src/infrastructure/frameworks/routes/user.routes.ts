// src/infrastructure/frameworks/routes/userRoutes.ts
import { Hono } from 'hono';
import type { Env } from '../hono.env.js';
import { UserController } from '../../../adapter/controllers/user.controller.js';

export const setUserRoutes = (app: Hono<Env>, controller: UserController) => {
    const route = new Hono<Env>();

    // Controllerの各メソッドにマッピング
    route.get('/:id', (c) => controller.getProfile(c));
    // route.put('/:id', (c) => controller.editProfile(c));

    app.route('/users', route);
};