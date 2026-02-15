import { findLocationsByUserIdQuery } from "@@/layers/location/app/lib/db/queries/find-locations-by-user-id-query";

export default defineAuthenticatedEventHandler((event) =>
  findLocationsByUserIdQuery(event.context.session.user.id),
);
