import type { UploadImagePayload } from "@@/layers/location/app/schemas/upload-image-schema";
import type { FetchError } from "ofetch";

import { useMutation } from "@tanstack/vue-query";

export const useCreateLocationLogImage = (
  locationSlug: MaybeRefOrGetter<string>,
  locationLogId: MaybeRefOrGetter<string>,
  userId: MaybeRefOrGetter<string>,
) => {
  const { $csrfFetch } = useNuxtApp();

  return useMutation<undefined, FetchError, File>({
    mutationKey: ["locations", userId, locationSlug, "logs", locationLogId, "images", "create"],
    mutationFn: async (image) => {
      const finalImage = await resizeImage(image);
      const imageChecksum = await getFileChecksum(finalImage);

      const uploadPayload: UploadImagePayload = {
        contentLength: finalImage.size,
        contentType: finalImage.type,
        checksum: imageChecksum,
        fileName: finalImage.name,
      };

      const { presignedUrl, key, fields } = await $csrfFetch(
        `/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}/upload-image`,
        {
          method: "POST",
          body: uploadPayload,
        },
      );

      const s3FormData = new FormData();
      Object.entries(fields).forEach(([key, value]) => s3FormData.append(key, value as string));
      s3FormData.append("file", finalImage);

      await $fetch(presignedUrl, {
        method: "POST",
        body: s3FormData,
        headers: {
          "x-amz-checksum-algorithm": "SHA256",
        },
      });

      await $csrfFetch(`/api/locations/${toValue(locationSlug)}/${toValue(locationLogId)}/images`, {
        method: "POST",
        body: { key },
      });
    },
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
