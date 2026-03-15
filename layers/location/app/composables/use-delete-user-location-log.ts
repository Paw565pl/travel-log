import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useDeleteUserLoactionLog = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationLogEntity, FetchError, undefined>({
    mutationKey: ["locations", userId, locationSlug, "logs", locationLogId, "delete"],
    mutationFn: () =>
      $csrfFetch(`/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}`, {
        method: "DELETE",
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({
        queryKey: ["locations", toValue(userId), toValue(locationSlug)],
      });
    },
  });
};
