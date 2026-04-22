# 使用方法
```
npm install
npm run dev
```

```
open http://localhost:3000
```

# 技術選定
個人的に推しているものには◎をつけています。

現時点での採用予定↓
| カテゴリ | 名前 | 備考 |
| --- | --- | --- |
| フレームワーク | Hono ||
| 認証 | better-auth ||
| DB | SQLite | 初期の開発をスムーズにするための仮のDBで、ある程度実装出来たらRDBに付け替える |
| ORM | Drizzle ORM ||
| ストレージ | 未定 |

## [フレームワーク](docs/framework.md)
### ◎ Hono
Expressの後継的存在。モダン、自由度が高い、高速。デフォルトでTS対応。すでにクリーンアーキテクチャを意識して設計を行っているので、型があるNest.jsより、こちらの方が設計通りの実装が可能であると考えられる。今回のプロジェクトの目的に一番

## [認証](docs/auth.md)
### Clerk
外部のIDasSを使用するという手。ライブラリを読み込むだけで使えるので、お手軽かつ安全。要件的には無料枠で十分足りる。

### ◎ better-auth
認証機構を構築するためのライブラリを使うという手。ユーザーデータや認証情報を自前のDBに持つ。全部自分で管理したい場合はこちら。

## DB
未定だが、実装段階ではSQLiteを用いて手軽に実装していく方針。クリーンアーキテクチャのおかげで、インフラの付け替えを手軽にできる（はず）なので、後に外部のRDBにつなげる。

## [ORM](docs/orm.md)
TypeScriptでのデータ型の定義とRDBのデータの定義を相互に変換したり、対応づける技術。

### ◎ Drizzle ORM
TypeScriptでスキーマを定義できる。よくHonoと組み合わせて使われる。

### Prizma
schema.prismaという独自の形式でスキーマを定義する。

## ストレージ
未定。

## バリデーション
TODO: バリデーションについても検討する必要あり！TypeScriptは型安全だが、それはコンパイル時の話であって、実行時は保証されない。特にAPIは外部からデータを受け取るので、バリデーションが必須！
https://zenn.dev/pocopota/articles/zod-introduction

## [その他](docs/other.md)
Geminiと話した内容をのせた

# ディレクトリ構成
```
src/  
 ┣ domain/                 # 【最内層】ビジネスルールとインターフェース  
 ┃ ┣ entities/             # 純粋なデータモデル（user.ts, company.ts）  
 ┃ ┣ repositories/         # DB操作のインターフェース（user-repository.ts）  
 ┃ ┣ auth/                # 認証のインターフェース（authenticator.ts）  
 ┃ ┗ policies/             # 認可のルール（ポリシー）を定義（user-policy.ts）  
 ┃  
 ┣ usecase/                # 【内層】アプリケーション固有のロジック  
 ┃ ┣ user/                 # 機能ごとのディレクトリ  
 ┃ ┗ dto/                  # 層を跨ぐ際のデータ型定義（Request/Response DTO）  
 ┃  
 ┣ presentation/           # 【外層】外部（HTTP/UI）とのアダプター  
 ┃ ┣ controllers/          # Controller（Hono Router）: 入力の受け口  
 ┃ ┣ middlewares/          # AuthGuard（認証ゲートキーパー）  
 ┃ ┃ ┗ auth-guard.ts  
 ┃ ┣ presenters/           # Presenter: 出力（JSON）の整形ロジック  
 ┃ ┗ hono-env.ts           # Honoの環境変数を定義  
 ┃  
 ┣ infrastructure/         # 【最外層】具体的なライブラリの実装  
 ┃ ┣ db/                   # Drizzleの設定  
 ┃ ┃ ┣ schema.ts           # SQLite/Postgresのテーブル定義  
 ┃ ┃ ┗ client.ts           # DB接続（local.db等）  
 ┃ ┣ repositories/         # UserRepository の具体的なDrizzle実装  
 ┃ ┗ auth/                 # Authenticator の具体的な実装  
 ┃   ┣ better-auth-authenticator.ts  
 ┃   ┗ clerk-authenticator.ts  
 ┃  
 ┗ index.ts                # エントリーポイント（DIの組み立てとサーバー起動）  
 ```

## Controllers
Honoのドキュメント的にはroutersの方が良いが、クリーンアーキテクチャを意識してcontrollersにしている。  

## AuthenticationとAuthorization
Authentication (アクセスした人がゲストもしくは誰であるかを特定する「認証」) : auth, authn  
Authorization (アクセスした人が操作を行えるかを確認する「認可」) : authz   

# 命名規則
通常は以下の命名規則に従う。  
なお、各規則は以下の通り。

| 名前 | 規則 |  
| --- | --- |  
| kebab-case | すべて小文字で、単語間をハイフンでつなぐ。 |  
| camelCase | 最初の単語は小文字で始め、2つ目以降の単語の先頭を大文字にする。 |  
| PascalCase | すべての単語の先頭を大文字にする。 |  
| snake_case | すべて小文字で、単語間をアンダースコアでつなぐ。 |  
| SCREAMING_SNAKE_CASE | すべて大文字で、単語間をアンダースコアでつなぐ。 |

## 全体
- notは使わない（二重否定になるリスク: !isNotAdmin）
- 略語を使いすぎない（一般的な略語は用いて良いが、自分だけが使うような略語は禁止）

## ディレクトリ・ファイル
| 対象 | ケース |  
| --- | --- |  
| ディレクトリ名 | kebab-case |  
| ファイル名 | kebab-case |  
| コンポネント名(JSX) | PascalCase |

OS間での大文字小文字のトラブルを防止するため、kebab-caseを用いる。

## 変数・定数・関数
| 対象 | ケース |  
| --- | --- |  
| 変数 | camelCase |  
| 関数 | camelCase |  
| 定数 | SCREAMING_SNAKE_CASE |

関数は動詞で始める。findUser()  
変数・定数でbooleanの場合はis,has,should,canなどで始める。isAdmin

## クラス・型・インターフェイス
| 対象 | ケース |  
| --- | --- |  
| ファイル名 | kebab-case |  
| クラス名 | PascalCase |  
| 型名 | PascalCase |  
| インターフェイス名 | PascalCase |

インターフェイス名の接頭辞にIをつけるのは時代遅れらしいのでつけない。  
(最初の言語としてJavaを触った民としては少し納得がいかない)

## 命名の例
```
// 📁 src/handlers/user-handler.ts (kebab-case)

// 🏢 Class (PascalCase)
export class AuthService {
  // 📝 Variable (camelCase)
  private readonly retryLimit = 3;

  // 🛠️ Method (camelCase)
  async verifyUser(userId: string): Promise<boolean> {
    // ...
  }
}

// 🏷️ Type/Interface (PascalCase)
export type UserInfo = {
  id: string;
  userName: string; // プロパティもcamelCase
};

// 🛡️ Zod Schema (suffix Schema)
export const createUserSchema = z.object({
  email: z.string().email(),
});
```