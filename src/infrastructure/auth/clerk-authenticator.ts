import { createClerkClient } from '@clerk/backend';
import type { Authenticator, AuthUser } from "../../domain/auth/authenticator.js";

export class ClerkAuthenticator implements Authenticator {
  private clerk;

  constructor() {
    this.clerk = createClerkClient({ 
      publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
      secretKey: process.env.CLERK_SECRET_KEY 
    });
  }

  async authenticate(request: Request): Promise<AuthUser | null> {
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
      };
    } catch (error) {
      console.error("Clerk authentication error:", error);
      return null;
    }
  }
}