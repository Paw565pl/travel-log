import type {
  LocationLogImageEntity,
  LocationLogImageEntityWithUrl,
} from "@@/layers/location/app/lib/db/schema/location-log-images";

import { users } from "@@/layers/auth/app/lib/db/schema";
import { locations } from "@@/layers/location/app/lib/db/schema/locations";
import { sql } from "drizzle-orm";
import { date, index, pgTable, real, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const locationLogs = pgTable(
  "location_logs",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    name: varchar("name", { length: 250 }).notNull(),
    description: varchar("description", { length: 500 }),
    startedAt: date("started_at").notNull(),
    endedAt: date("ended_at").notNull(),
    lat: real("lat").notNull(),
    long: real("long").notNull(),
    locationId: uuid("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index().on(t.userId), index().on(t.locationId, t.createdAt.desc(), t.id.asc())],
);

export type LocationLogEntity = typeof locationLogs.$inferSelect;

export type LocationLogEntityWithImages = LocationLogEntity & {
  images: LocationLogImageEntity[];
};

export type LocationLogEntityWithImagesWithUrl = LocationLogEntity & {
  imagesWithUrl: LocationLogImageEntityWithUrl[];
};
