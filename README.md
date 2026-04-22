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
├── domain/                 # 【最内層：Domain層】純粋なビジネスルール
│   ├── entities/           # Drizzleに依存しない純粋な型定義（例: user.entity.ts）
│   ├── policies/           # 認可基準（例: "投稿者本人のみ編集可能"）
│   └── services/           # 複数エンティティにまたがるドメイン知識
├── application/            # 【内層：Application層】ユースケースと抽象化
│   ├── usecases/           # 手続き的なロジック（例: get-user-profile.ts）
│   └── ports/              # 外界へのインターフェース（Repository, Auth, Storage等のInterface）
├── adapters/               # 【外層：Interface Adapter層】変換器
│   ├── controllers/        # Honoのハンドラ、リクエストのパース
│   ├── repositories/       # Drizzleを用いたRepository実装（Application/Portsを実装）
│   └── presenters/         # レスポンス形式の整形（Honoのc.json呼び出し等）
├── infrastructure/         # 【最外層：Infrastructure層】具体的な技術スタック
│   ├── database/           # Drizzle接続設定、schema.ts（DBの物理構造）
│   ├── authentication/     # better-authの設定本体
│   ├── di/                 # 依存性の注入を行う（例: user-module.ts）
│   └── frameworks/         # HonoのAppインスタンス、ルーティング定義
├── shared/                 # 全レイヤーで共通利用するユーティリティ（任意）
└── index.ts                # エントリーポイント
```

## AuthenticationとAuthorization
Authentication (アクセスした人がゲストもしくは誰であるかを特定する「認証」) : auth
Authorization (アクセスした人が操作を行えるかを確認する「認可」) 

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
ファイル名では必要に応じて、`user.entity.ts`のようにドットを用いる。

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