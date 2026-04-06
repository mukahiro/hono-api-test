// 認証後のユーザー情報の共通型
export interface AuthUser {
  id: string;
  role: string;
  companyId: string | null;
}

// 認証器のインターフェース
export interface Authenticator {
  authenticate(request: Request): Promise<AuthUser | null>;
}