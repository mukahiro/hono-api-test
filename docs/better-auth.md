# better-authのテスト

## 登録
```
curl -X POST http://localhost:3000/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

## ログイン
```
curl -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## ユーザー取得
```
curl -X GET http://localhost:3000/api/users/c8FTW3WbJGkdQy71LUgQ73SqzFcmn0mg   -b cookies.txt   -i
```