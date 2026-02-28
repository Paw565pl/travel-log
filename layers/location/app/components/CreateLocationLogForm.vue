<script lang="ts" setup>
import type { LocationLogFormData } from "@@/layers/location/app/schemas/location-log-schema";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

const route = useRoute();
const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: location,
  error,
  suspense,
} = useFetchUserLocationDetails(() => route.params.slug as string, userId);
onServerPrefetch(async () => await suspense());

effect(async () => {
  if (error.value) {
    if (error.value.status === 404) await navigateTo("/dashboard", { replace: true });
    else throw error.value;
  }
});

effect(() => {
  if (location.value) mapStore.locations = [location.value];
});

const handleSubmit = (formData: LocationLogFormData) => {
  console.log("submitted", formData);
};
</script>

<template>
  <LocationLogForm
    v-if="location"
    card-title="Add Location Log"
    :is-submit-pending="false"
    :location="location"
    @submit="handleSubmit"
  />
</template>
