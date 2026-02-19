import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import { queryOptions, useQuery } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

const fetchUserLocationDetailsOptions = (slug: MaybeRef<string>, userId: MaybeRef<string>) => {
  const requestFetch = useRequestFetch();

  return queryOptions<LocationEntity, FetchError>({
    queryKey: ["locations", userId, slug],
    queryFn: () => requestFetch(`/api/locations/${toValue(slug)}`),
  });
};

export const useFetchUserLocationDetails = (slug: MaybeRef<string>, userId: MaybeRef<string>) =>
  useQuery(fetchUserLocationDetailsOptions(slug, userId));
