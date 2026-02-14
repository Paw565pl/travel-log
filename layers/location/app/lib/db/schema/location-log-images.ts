import { users } from "@@/layers/auth/app/lib/db/schema";
import { locationLogs } from "@@/layers/location/app/lib/db/schema/location-logs";
import { sql } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const locationLogImages = pgTable("location_log_images", {
  id: uuid("id")
    .primaryKey()
    .default(sql`uuidv7()`),
  key: varchar("key", { length: 250 }).notNull(),
  locationLogId: uuid("location_log_id")
    .notNull()
    .references(() => locationLogs.id),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});
