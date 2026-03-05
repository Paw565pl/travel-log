import type { LocationEntityWithLogs } from "@@/layers/location/app/lib/db/schema/locations";
import { queryOptions, useQuery } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchUserLocationDetailsOptions = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
  enabled?: MaybeRefOrGetter<boolean>,
) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntityWithLogs, FetchError>({
    queryKey: ["locations", userId, slug],
    queryFn: () => requestFetch(`/api/locations/${toValue(slug)}`),
    enabled,
  });
};

export const useFetchUserLocationDetails = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
  enabled?: MaybeRefOrGetter<boolean>,
) => useQuery(fetchUserLocationDetailsOptions(slug, userId, enabled));
