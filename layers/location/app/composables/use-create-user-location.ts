import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useCreateUserLocation = (userId: MaybeRefOrGetter<string>) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<LocationEntity, FetchError, LocationFormData>({
    mutationKey: ["locations", userId, "create"],
    mutationFn: (data) =>
      $csrfFetch("/api/locations", {
        method: "POST",
        body: data,
      }),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({ queryKey: ["locations", toValue(userId)] });
    },
  });
};
