import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useDeleteUserLocation = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationEntity, FetchError, undefined>({
    mutationKey: ["locations", userId, slug, "delete"],
    mutationFn: () =>
      $csrfFetch(`/api/locations/${toValue(slug)}`, {
        method: "DELETE",
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({ queryKey: ["locations", toValue(userId)] });
    },
  });
};
