import type { SearchLocationResult } from "@@/layers/location/app/types/search-location-result";
import type { FetchError } from "ofetch";

import { queryOptions, useQuery } from "@tanstack/vue-query";

const fetchSearchLocationsOptions = (query: MaybeRefOrGetter<string>) => {
  const requestFetch = useRequestFetch();

  return queryOptions<SearchLocationResult[], FetchError>({
    queryKey: ["search-locations", query],
    queryFn: () =>
      requestFetch("/api/search", {
        query: {
          query: toValue(query),
        },
      }),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    enabled: () => !!toValue(query),
  });
};

export const useFetchSearchLocations = (query: MaybeRefOrGetter<string>) =>
  useQuery(fetchSearchLocationsOptions(query));
