import type { LocationLogEntity } from "@@/layers/location/app/lib/db/schema/location-logs";
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useUpdateUserLocationLog = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationLogEntity, FetchError, LocationLogFormData>({
    mutationKey: ["locations", userId, locationSlug, "logs", locationLogId, "update"],
    mutationFn: (data) =>
      $csrfFetch(`/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}`, {
        method: "PUT",
        body: data,
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({
        queryKey: ["locations", toValue(userId), toValue(locationSlug)],
      });
    },
  });
};
