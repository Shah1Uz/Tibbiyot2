import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const hospitals = pgTable("hospitals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  region: text("region").notNull(),
  phone: text("phone"),
  rating: real("rating").default(0),
  specialties: jsonb("specialties").$type<string[]>().default([]),
  images: jsonb("images").$type<string[]>().default([]),
  status: text("status").default("Open 24/7"),
  description: text("description"),
  isEmergency: integer("is_emergency").default(1),
});

export const insertHospitalSchema = createInsertSchema(hospitals).omit({
  id: true,
});

export type InsertHospital = z.infer<typeof insertHospitalSchema>;
export type Hospital = typeof hospitals.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
