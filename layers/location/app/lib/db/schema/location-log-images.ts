import { users } from "@@/layers/auth/app/lib/db/schema";
import { locationLogs } from "@@/layers/location/app/lib/db/schema/location-logs";
import { sql } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar, index } from "drizzle-orm/pg-core";

export const locationLogImages = pgTable(
  "location_log_images",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    key: varchar("key", { length: 250 }).notNull(),
    locationLogId: uuid("location_log_id")
      .notNull()
      .references(() => locationLogs.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index().on(t.locationLogId, t.createdAt.desc(), t.id.asc()), index().on(t.userId)],
);

export type LocationLogImageEntity = typeof locationLogImages.$inferSelect;

export type LocationLogImageEntityWithUrl = LocationLogImageEntity & {
  url: string;
};
