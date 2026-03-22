import { eq, and, like, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, products, categories, collections, cartItems, wishlistItems, orders, orderItems, productVariants } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ PRODUCT QUERIES ============

export async function getProducts(limit?: number, offset?: number) {
  const db = await getDb();
  if (!db) return [];
  
  let query: any = db.select().from(products).orderBy(desc(products.displayOrder), desc(products.createdAt));
  if (limit) query = query.limit(limit);
  if (offset) query = query.offset(offset);
  return query;
}

export async function getProductsByCategory(categoryId: number, limit?: number, offset?: number) {
  const db = await getDb();
  if (!db) return [];
  
  let query: any = db.select().from(products).where(eq(products.categoryId, categoryId)).orderBy(desc(products.displayOrder));
  if (limit) query = query.limit(limit);
  if (offset) query = query.offset(offset);
  return query;
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getFeaturedProducts(limit: number = 6) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(products).where(eq(products.featured, true)).limit(limit);
}

export async function searchProducts(query: string, limit: number = 20) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(products).where(like(products.name, `%${query}%`)).limit(limit);
}

// ============ CATEGORY QUERIES ============

export async function getCategories() {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(categories).orderBy(categories.displayOrder);
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCategoryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(categories).where(eq(categories.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ COLLECTION QUERIES ============

export async function getCollections() {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(collections).orderBy(collections.displayOrder);
}

export async function getCollectionBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(collections).where(eq(collections.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCollectionById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(collections).where(eq(collections.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ CART QUERIES ============

export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(cartItems).where(eq(cartItems.userId, userId));
}

export async function addToCart(userId: number, productId: number, quantity: number, selectedVariants: Record<string, string> = {}) {
  const db = await getDb();
  if (!db) return null;
  
  const existing = await db.select().from(cartItems).where(and(eq(cartItems.userId, userId), eq(cartItems.productId, productId))).limit(1);
  
  if (existing.length > 0) {
    await db.update(cartItems).set({ quantity: existing[0].quantity + quantity }).where(eq(cartItems.id, existing[0].id));
    return existing[0];
  }
  
  return db.insert(cartItems).values({ userId, productId, quantity, selectedVariants });
}

export async function removeFromCart(cartItemId: number) {
  const db = await getDb();
  if (!db) return false;
  
  await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
  return true;
}

export async function updateCartItemQuantity(cartItemId: number, quantity: number) {
  const db = await getDb();
  if (!db) return false;
  
  if (quantity <= 0) {
    await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
  } else {
    await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, cartItemId));
  }
  return true;
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) return false;
  
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
  return true;
}

// ============ WISHLIST QUERIES ============

export async function getWishlistItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(wishlistItems).where(eq(wishlistItems.userId, userId));
}

export async function addToWishlist(userId: number, productId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const existing = await db.select().from(wishlistItems).where(and(eq(wishlistItems.userId, userId), eq(wishlistItems.productId, productId))).limit(1);
  if (existing.length > 0) return existing[0];
  
  return db.insert(wishlistItems).values({ userId, productId });
}

export async function removeFromWishlist(userId: number, productId: number) {
  const db = await getDb();
  if (!db) return false;
  
  await db.delete(wishlistItems).where(and(eq(wishlistItems.userId, userId), eq(wishlistItems.productId, productId)));
  return true;
}

export async function isInWishlist(userId: number, productId: number) {
  const db = await getDb();
  if (!db) return false;
  
  const result = await db.select().from(wishlistItems).where(and(eq(wishlistItems.userId, userId), eq(wishlistItems.productId, productId))).limit(1);
  return result.length > 0;
}

// ============ ORDER QUERIES ============

export async function getUserOrders(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getOrderById(orderId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createOrder(userId: number, totalAmount: string, shippingAddress: Record<string, unknown>, customerEmail: string, customerName: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.insert(orders).values({
    userId,
    totalAmount: totalAmount as any,
    shippingAddress,
    customerEmail,
    customerName,
    status: 'pending',
  });
  
  return result;
}

export async function updateOrderStatus(orderId: number, status: 'pending' | 'completed' | 'failed' | 'refunded', stripePaymentIntentId?: string) {
  const db = await getDb();
  if (!db) return false;
  
  const updateData: any = { status };
  if (stripePaymentIntentId) updateData.stripePaymentIntentId = stripePaymentIntentId;
  
  await db.update(orders).set(updateData).where(eq(orders.id, orderId));
  return true;
}

export async function getOrderByStripePaymentIntentId(stripePaymentIntentId: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(orders).where(eq(orders.stripePaymentIntentId, stripePaymentIntentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ ORDER ITEMS QUERIES ============

export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

export async function createOrderItems(orderId: number, items: Array<{ productId: number; productName: string; quantity: number; price: string; selectedVariants?: Record<string, string> }>) {
  const db = await getDb();
  if (!db) return null;
  
  return db.insert(orderItems).values(
    items.map(item => ({
      orderId,
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      price: item.price as any,
      selectedVariants: item.selectedVariants || {},
    }))
  );
}
