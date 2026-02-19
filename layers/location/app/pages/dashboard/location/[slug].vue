<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

definePageMeta({
  layout: "dashboard",
});

const {
  params: { slug },
} = useRoute();
const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: location,
  isLoading,
  error,
  suspense,
} = useFetchUserLocationDetails(slug as string, userId);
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
</script>

<template>
  <UiSkeleton v-if="isLoading || !location" class="h-32 w-full" />

  <section v-else>
    <h2 class="text-2xl font-semibold">{{ location.name }}</h2>

    <p>{{ location.description }}</p>

    <dl class="text-sm text-muted-foreground">
      <div class="flex gap-1">
        <dt>Latitude:</dt>
        <dd>{{ location.lat }}</dd>
      </div>

      <div class="flex gap-1">
        <dt>Longitude:</dt>
        <dd>{{ location.long }}</dd>
      </div>
    </dl>

    <div v-if="location.logs.length === 0" class="mt-4 space-y-1">
      <p class="text-sm italic">Add a location log to get started</p>

      <NuxtLink to="#">
        <UiButton>
          Add Location Log
          <Icon :name="ICONS.addLocationLog" />
        </UiButton>
      </NuxtLink>
    </div>
  </section>
</template>
