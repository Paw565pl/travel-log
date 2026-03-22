<script lang="ts" setup>
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";

import { toast } from "vue-sonner";

const route = useRoute();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: location,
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

const { mutate: createLocationLog, isPending } = useCreateUserLocationLog(
  () => route.params.slug as string,
  userId,
);

const handleSubmit = (formData: LocationLogFormData) => {
  createLocationLog(formData, {
    onSuccess: async (locationLog) => {
      toast.success("Location log added successfully!");
      await navigateTo(`/dashboard/location/${route.params.slug}/${locationLog.id}`);
    },
    onError: () => {
      toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <LocationLogForm
    v-if="location"
    card-title="Add Location Log"
    :is-submit-pending="isPending"
    :location="location"
    @submit="handleSubmit"
  />
</template>
