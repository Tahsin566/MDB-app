import { sql } from "drizzle-orm";
import { varchar, text, pgTable, uuid, boolean, date, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// --- Tables ---

export const users = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("userId").notNull().unique(), 
  sessionId: varchar("sessionId").notNull(),
  role: varchar("role").notNull().default("user"),
  added_at: date("added_at").default(sql`now()`).notNull(),
});

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull().unique(), // e.g., "Technology", "Health"
  slug: varchar("slug").notNull().unique(), // e.g., "technology"
  catImage: varchar("catImage").notNull().default(""),
});

export const blogs = pgTable("blogs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").default("").notNull(),
  content: text("content").default("").notNull(),
  category: text("category").default("All").notNull(),
  image: text("image").notNull().default(""),
  isFeatured: boolean("isFeatured").notNull().default(false),
  isApproved: boolean("isApproved").notNull().default(false),
  authorId: varchar("authorId")
    .notNull()
    .references(() => users.userId, { onDelete: "cascade" }),
  categoryId: uuid("categoryId")
    .notNull()
    .references(() => categories.id, { onDelete: "restrict" }),
  date_blog_added: date("date_blog_added").default(sql`now()`).notNull(),
});

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  text: text("text").notNull(),
  blogId: uuid("blogId")
    .notNull()
    .references(() => blogs.id, { onDelete: "cascade" }),
  authorId: varchar("authorId")
    .notNull()
    .references(() => users.userId, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// --- Relations ---

export const usersRelations = relations(users, ({ many }) => ({
  blogs: many(blogs),
  comments: many(comments),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  blogs: many(blogs),
}));

export const blogsRelations = relations(blogs, ({ one, many }) => ({
  author: one(users, {
    fields: [blogs.authorId],
    references: [users.userId],
  }),
  category: one(categories, {
    fields: [blogs.categoryId],
    references: [categories.id],
  }),
  comments: many(comments),
}));

export const commentsRelations = relations(comments, ({ one }) => ({
  blog: one(blogs, {
    fields: [comments.blogId],
    references: [blogs.id],
  }),
  author: one(users, {
    fields: [comments.authorId],
    references: [users.userId],
  }),
}));