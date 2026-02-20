import type { LocationEntityWithLogs } from "@@/layers/location/app/lib/db/schema/locations";
import { queryOptions, useQuery } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchUserLocationDetailsOptions = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntityWithLogs, FetchError>({
    queryKey: ["locations", toValue(userId), toValue(slug)],
    queryFn: () => requestFetch(`/api/locations/${toValue(slug)}`),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useFetchUserLocationDetails = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => useQuery(fetchUserLocationDetailsOptions(slug, userId));
