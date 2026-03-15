import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { FetchError } from "ofetch";

import { queryOptions, useQuery } from "@tanstack/vue-query";

const fetchUserLocationsOptions = (userId: MaybeRefOrGetter<string>) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntity[], FetchError>({
    queryKey: ["locations", userId],
    queryFn: () => requestFetch("/api/locations"),
  });
};

export const useFetchUserLocations = (userId: MaybeRefOrGetter<string>) =>
  useQuery(fetchUserLocationsOptions(userId));
