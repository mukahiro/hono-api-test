import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// ユーザーテーブルの定義
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  companyId: text('id').primaryKey(),
  role: text('id').notNull().primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }),
  updatedAt: integer('updated_at', { mode: 'timestamp' }),
  deletedAt: integer('deleted_at', { mode: 'timestamp' }),
});