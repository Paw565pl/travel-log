import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import { queryOptions, useQuery } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchUserLocationsOptions = (userId: MaybeRefOrGetter<string>) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntity[], FetchError>({
    queryKey: ["locations", toValue(userId)],
    queryFn: () => requestFetch("/api/locations"),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useFetchUserLocations = (userId: MaybeRefOrGetter<string>) =>
  useQuery(fetchUserLocationsOptions(userId));
