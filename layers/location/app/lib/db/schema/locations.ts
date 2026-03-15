import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";

import { users } from "@@/layers/auth/app/lib/db/schema";
import { sql } from "drizzle-orm";
import { pgTable, real, timestamp, unique, uuid, varchar, index } from "drizzle-orm/pg-core";

export const locationsIndexes = {
  uniqueSlug: "locations_slug_key",
  uniqueNamePerUser: "locations_name_user_id_unique",
} as const;

export const locations = pgTable(
  "locations",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    slug: varchar("slug", { length: 300 }).notNull().unique(locationsIndexes.uniqueSlug),
    name: varchar("name", { length: 250 }).notNull(),
    description: varchar("description", { length: 500 }),
    lat: real("lat").notNull(),
    long: real("long").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index().on(t.userId, t.createdAt.desc(), t.id.asc()),
    unique(locationsIndexes.uniqueNamePerUser).on(t.userId, t.name),
  ],
);

export type LocationEntity = typeof locations.$inferSelect;

export type LocationEntityWithLogs = LocationEntity & {
  logs: LocationLogEntity[];
};
