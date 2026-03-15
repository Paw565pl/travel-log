import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useUpdateUserLocation = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationEntity, FetchError, LocationFormData>({
    mutationKey: ["locations", userId, slug, "update"],
    mutationFn: (data) =>
      $csrfFetch(`/api/locations/${toValue(slug)}`, {
        method: "PUT",
        body: data,
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({ queryKey: ["locations", toValue(userId)] });
    },
  });
};
