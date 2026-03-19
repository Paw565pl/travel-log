<script lang="ts" setup>
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";

import { toast } from "vue-sonner";

const route = useRoute();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: location,
  error: locationError,
  suspense: locationSuspense,
} = useFetchUserLocationDetails(() => route.params.slug as string, userId);

effect(async () => {
  if (locationError.value) {
    if (locationError.value.status === 404) await navigateTo("/dashboard", { replace: true });
    else throw locationError.value;
  }
});

const {
  data: locationLog,
  error: locationLogError,
  suspense: locationLogSuspense,
} = useFetchUserLocationLog(
  () => route.params.slug as string,
  () => ("logId" in route.params ? (route.params.logId as string) : ""),
  userId,
);
onServerPrefetch(async () => await Promise.all([locationSuspense(), locationLogSuspense()]));

effect(async () => {
  if (locationLogError.value) {
    if (locationLogError.value.status === 404) await navigateTo("/dashboard", { replace: true });
    else throw locationLogError.value;
  }
});

const { mutate: updateLocationLog, isPending } = useUpdateUserLocationLog(
  () => route.params.slug as string,
  () => ("logId" in route.params ? (route.params.logId as string) : ""),
  userId,
);

const handleSubmit = (formData: LocationLogFormData) => {
  updateLocationLog(formData, {
    onSuccess: async (locationLog) => {
      toast.success("Location log updated successfully!");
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
    v-if="location && locationLog"
    card-title="Update Location Log"
    :is-submit-pending="isPending"
    :location="location"
    :default-values="locationLog"
    @submit="handleSubmit"
  />
</template>
