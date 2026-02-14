import { users } from "@@/layers/auth/app/lib/db/schema";
import { sql } from "drizzle-orm";
import { pgTable, real, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const locations = pgTable("locations", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  slug: varchar("slug", { length: 250 }).notNull().unique(),
  name: varchar("name", { length: 250 }).notNull(),
  description: varchar("description", { length: 5000 }),
  lat: real("lat").notNull(),
  long: real("long").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});
