<script lang="ts" setup>
import type { LocationFormData } from "@@/layers/location/app/schemas/location-schema";

import { toast } from "vue-sonner";

const route = useRoute();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: location,
  isLoading,
  error,
  suspense,
} = useFetchUserLocationDetails(() => route.params.slug as string, userId);
onServerPrefetch(async () => await suspense());

watchEffect(async () => {
  if (!error.value) return;

  if (error.value.status === 404 || error.value.status === 400)
    await navigateTo("/dashboard", { replace: true });
  else throw createFetchError(error.value);
});

const { mutate: updateLocation, isPending } = useUpdateUserLocation(
  () => route.params.slug as string,
  userId,
);

const handleSubmit = (formData: LocationFormData) => {
  updateLocation(formData, {
    onSuccess: async (updatedLocation) => {
      toast.success("Location updated successfully!");
      await navigateTo(`/dashboard/location/${updatedLocation.slug}`);
    },
    onError: (error) => {
      if (error.status === 409) toast.error(error.data.message);
      else toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <UiSkeleton v-if="isLoading || !location" class="h-180 w-110" />

  <LocationForm
    v-else
    card-title="Update location"
    :is-submit-pending="isPending"
    :default-values="location"
    @submit="handleSubmit"
  />
</template>
