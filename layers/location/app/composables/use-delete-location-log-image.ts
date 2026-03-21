import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useDeleteLocationLogImage = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<undefined, FetchError, { imageId: string }>({
    mutationKey: ["locations", userId, locationSlug, "logs", locationLogId, "images", "delete"],
    mutationFn: ({ imageId }) =>
      $csrfFetch(
        `/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}/images/${toValue(imageId)}`,
        {
          method: "DELETE",
        },
      ),
    onSuccess: (_, __, ___, { client }) => {
      client.invalidateQueries({
        queryKey: [
          "locations",
          toValue(userId),
          toValue(locationSlug),
          "logs",
          toValue(locationLogId),
        ],
      });
    },
  });
};
