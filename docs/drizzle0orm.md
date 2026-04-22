# Drizzle ORM

## DrizzleStudio
ブラウザでデータベース内を閲覧できるGUI   
起動後に https://local.drizzle.studio/ で見れる
```
npx drizzle-kit studio
```

## 各種コマンド
```
npx drizzle-kit generate  # マイグレーションファイル生成
npx drizzle-kit migrate   # マイグレーション実行
npx drizzle-kit push      # 開発時の直接適用
npx drizzle-kit pull      # DBからスキーマを逆生成
```