import type { LocationLogEntityWithImagesWithUrl } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { FetchError } from "ofetch";

import { queryOptions, useQuery } from "@tanstack/vue-query";

const fetchUserLocationLogOptions = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationLogEntityWithImagesWithUrl, FetchError>({
    queryKey: ["locations", userId, locationSlug, "logs", locationLogId],
    queryFn: () =>
      requestFetch(`/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}`),
  });
};

export const useFetchUserLocationLog = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => useQuery(fetchUserLocationLogOptions(locationSlug, locationLogId, userId));
