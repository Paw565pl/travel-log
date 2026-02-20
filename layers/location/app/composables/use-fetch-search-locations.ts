import type { SearchLocationResult } from "@@/layers/location/app/types/search-location-result";
import { queryOptions, useQuery, type UseQueryOptions } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchSearchLocationsOptions = (
  query: MaybeRefOrGetter<string>,
  options?: Omit<UseQueryOptions, "queryKey">,
) => {
  const requestFetch = useRequestFetch();

  return queryOptions<SearchLocationResult[], FetchError>({
    queryKey: ["search-locations", toValue(query)],
    queryFn: () =>
      requestFetch("/api/search", {
        query: {
          query: toValue(query),
        },
      }),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    ...options,
  });
};

export const useFetchSearchLocations = (
  query: MaybeRefOrGetter<string>,
  options?: Omit<UseQueryOptions, "queryKey">,
) => useQuery(fetchSearchLocationsOptions(query, options));
