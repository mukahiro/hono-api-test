import 'dotenv/config'
import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { clerkMiddleware, getAuth } from '@hono/clerk-auth'

// ルーターの初期化
const userRoute = new Hono()

// 1. ミドルウェアの適用 (この配下のルートはすべてClerkのトークン検証が走る)
userRoute.use('*', clerkMiddleware())

// 2. エンドポイントの実装
userRoute.get('/profile', async (c) => {
  // 3. getAuth(c) で検証済みの認証情報（ペイロード）を取得
  const auth = getAuth(c)

  console.log(auth)

  // 4. 未認証（トークンがない、または期限切れ）の場合は401を返す
  if (!auth?.userId) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  // BtoB特有の「所属組織（企業）ID」も取得可能（Clerk側でOrganizations機能をONにしている場合）
  const orgId = auth.orgId 

  // --- ここから下がクリーンアーキテクチャのビジネスロジック呼び出し ---
  try {
    // 例: UseCaseにuserIdを渡してDBから情報を取得する
    // const userData = await userUseCase.getUserProfile(auth.userId, orgId);
    
    return c.json({
      message: 'Success',
      userId: auth.userId,
      orgId: orgId || 'No Organization',
    })
  } catch (error) {
    return c.json({ error: 'Internal Server Error' }, 500)
  }
})

serve({
  fetch: userRoute.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
