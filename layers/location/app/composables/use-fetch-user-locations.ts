import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import { queryOptions, useQuery } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchUserLocationsOptions = (userId: MaybeRef<string>) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntity[], FetchError>({
    queryKey: ["locations", "user", userId],
    queryFn: () => requestFetch("/api/locations"),
  });
};

export const useFetchUserLocations = (userId: MaybeRef<string>) =>
  useQuery(fetchUserLocationsOptions(userId));
