import { createClerkClient } from '@clerk/backend';
import type { AuthenticationInterface } from "../../application/ports/authentication.interface.js";
import type { Actor } from '../../domain/entities/actor.entity.js';

/**
 * 外部の認証サービスClerkによる認証の実装
 */
export class ClerkAuthenticator implements AuthenticationInterface {
  private clerk;

  constructor() {
    this.clerk = createClerkClient({ 
      publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
      secretKey: process.env.CLERK_SECRET_KEY 
    });
  }

  /**
   * 認証を行う
   * @param request リクエスト
   * @returns 認証に成功：アクター情報　失敗：null
   */
  async authenticate(request: Request): Promise<Actor | null> {
    try {
      const { isSignedIn, toAuth } = await this.clerk.authenticateRequest(request);

      if (!isSignedIn) {
        return null;
      }

      const auth = toAuth();
      
      return {
        id: auth.userId,
        role: (auth.sessionClaims?.role as string) || "general",
        companyId: (auth.sessionClaims?.companyId as string) || null,
        name: (auth.sessionClaims?.name as string) || "noname",
      };
    } catch (error) {
      console.error("Clerk authentication error:", error);
      return null;
    }
  }
}