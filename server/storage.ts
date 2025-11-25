import { users, pages, redirects, contactSubmissions, blogs, type User, type InsertUser, type Page, type InsertPage, type Redirect, type InsertRedirect, type ContactSubmission, type InsertContactSubmission, type Blog, type InsertBlog } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Page operations
  getAllPages(): Promise<Page[]>;
  getPageBySlug(slug: string): Promise<Page | undefined>;
  getPageWithAlternate(slug: string): Promise<{ page: Page; alternate: Page | null } | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: number, page: Partial<InsertPage>): Promise<Page>;
  deletePage(id: number): Promise<void>;
  
  // Redirect operations
  getAllRedirects(): Promise<Redirect[]>;
  getRedirectByFromPath(fromPath: string): Promise<Redirect | undefined>;
  getRedirectByPath(path: string): Promise<Redirect | undefined>;
  createRedirect(redirect: InsertRedirect): Promise<Redirect>;
  updateRedirect(id: number, redirect: Partial<InsertRedirect>): Promise<Redirect>;
  deleteRedirect(id: number): Promise<void>;
  
  // Contact submission operations
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;

  // Blog operations
  getAllBlogs(): Promise<Blog[]>;
  getBlogBySlug(slug: string): Promise<Blog | undefined>;
  getBlogsByStatus(status: string): Promise<Blog[]>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  updateBlog(id: number, blog: Partial<InsertBlog>): Promise<Blog>;
  deleteBlog(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Page operations
  async getAllPages(): Promise<Page[]> {
    return await db.select().from(pages).orderBy(desc(pages.updatedAt));
  }

  async getPageBySlug(slug: string): Promise<Page | undefined> {
    // Normalize slug: ensure leading slash, remove trailing slash (except for root)
    const normalizedSlug = slug === '/' ? '/' : ('/' + slug.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/');
    const [page] = await db.select().from(pages).where(eq(pages.slug, normalizedSlug));
    return page || undefined;
  }

  async getPageWithAlternate(slug: string): Promise<{ page: Page; alternate: Page | null } | undefined> {
    // Normalize slug: ensure leading slash, remove trailing slash (except for root)
    const normalizedSlug = slug === '/' ? '/' : ('/' + slug.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/');
    const [page] = await db.select().from(pages).where(eq(pages.slug, normalizedSlug));
    if (!page) return undefined;

    let alternate = null;
    if (page.alternatePageId) {
      [alternate] = await db.select().from(pages).where(eq(pages.id, page.alternatePageId));
    }

    return { page, alternate };
  }

  async createPage(insertPage: InsertPage): Promise<Page> {
    const [page] = await db
      .insert(pages)
      .values({
        ...insertPage,
        updatedAt: new Date(),
      })
      .returning();
    return page;
  }

  async updatePage(id: number, updateData: Partial<InsertPage>): Promise<Page> {
    const [page] = await db
      .update(pages)
      .set({
        ...updateData,
        updatedAt: new Date(),
      })
      .where(eq(pages.id, id))
      .returning();
    return page;
  }

  async deletePage(id: number): Promise<void> {
    await db.delete(pages).where(eq(pages.id, id));
  }

  // Redirect operations
  async getAllRedirects(): Promise<Redirect[]> {
    return await db.select().from(redirects).orderBy(desc(redirects.createdAt));
  }

  async getRedirectByFromPath(fromPath: string): Promise<Redirect | undefined> {
    const [redirect] = await db.select().from(redirects).where(eq(redirects.fromPath, fromPath));
    return redirect || undefined;
  }

  async getRedirectByPath(path: string): Promise<Redirect | undefined> {
    const [redirect] = await db.select().from(redirects).where(eq(redirects.fromPath, path));
    return redirect || undefined;
  }

  async createRedirect(insertRedirect: InsertRedirect): Promise<Redirect> {
    const [redirect] = await db
      .insert(redirects)
      .values(insertRedirect)
      .returning();
    return redirect;
  }

  async updateRedirect(id: number, updateData: Partial<InsertRedirect>): Promise<Redirect> {
    const [redirect] = await db
      .update(redirects)
      .set(updateData)
      .where(eq(redirects.id, id))
      .returning();
    return redirect;
  }

  async deleteRedirect(id: number): Promise<void> {
    await db.delete(redirects).where(eq(redirects.id, id));
  }

  // Contact submission operations
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const [submission] = await db
      .insert(contactSubmissions)
      .values(insertSubmission)
      .returning();
    return submission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }

  // Blog operations
  async getAllBlogs(): Promise<Blog[]> {
    return await db.select().from(blogs).orderBy(desc(blogs.createdAt));
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    const normalizedSlug = slug === '/' ? '/' : ('/' + slug.replace(/^\/+|\/+$/g, '')).replace(/\/+/g, '/');
    const [blog] = await db.select().from(blogs).where(eq(blogs.slug, normalizedSlug));
    return blog || undefined;
  }

  async getBlogsByStatus(status: string): Promise<Blog[]> {
    return await db.select().from(blogs).where(eq(blogs.status, status)).orderBy(desc(blogs.createdAt));
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const [blog] = await db
      .insert(blogs)
      .values({
        ...insertBlog,
        updatedAt: new Date(),
      })
      .returning();
    return blog;
  }

  async updateBlog(id: number, updateData: Partial<InsertBlog>): Promise<Blog> {
    const [blog] = await db
      .update(blogs)
      .set({
        ...updateData,
        updatedAt: new Date(),
      })
      .where(eq(blogs.id, id))
      .returning();
    return blog;
  }

  async deleteBlog(id: number): Promise<void> {
    await db.delete(blogs).where(eq(blogs.id, id));
  }
}

export const storage = new DatabaseStorage();
