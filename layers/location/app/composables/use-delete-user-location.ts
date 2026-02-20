import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import { useMutation } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

export const useDeleteUserLocation = (
  slug: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationEntity, FetchError, undefined>({
    mutationKey: ["locations", toValue(userId), toValue(slug), "delete"],
    mutationFn: () =>
      $csrfFetch(`/api/locations/${toValue(slug)}`, {
        method: "DELETE",
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({ queryKey: ["locations", toValue(userId)] });
    },
  });
};
