<script lang="ts" setup>
import { useMapStore } from "@@/layers/location/app/stores/map-store";

const route = useRoute();
const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const {
  data: locationLog,
  isLoading,
  error,
  suspense,
} = useFetchUserLocationLog(
  () => route.params.slug as string,
  () => ("logId" in route.params ? (route.params.logId as string) : ""),
  userId,
);
onServerPrefetch(async () => await suspense());

watchEffect(async () => {
  if (!error.value) return;

  if (error.value.status === 404 || error.value.status === 400)
    await navigateTo("/dashboard", { replace: true });
  else throw createFetchError(error.value);
});

watchEffect(() => {
  if (!locationLog.value) return;
  mapStore.setLocationLogMapPoint(route.params.slug as string, locationLog.value);
});
</script>

<template>
  <UiSkeleton v-if="isLoading || !locationLog" class="h-40 w-full" />

  <section v-else>
    <h2 class="text-2xl font-semibold">{{ locationLog.name }}</h2>

    <p>{{ locationLog.description }}</p>

    <dl class="mb-2 text-sm text-muted-foreground">
      <div class="flex gap-1">
        <dt>Date:</dt>
        <dd v-if="locationLog.startedAt !== locationLog.endedAt">
          {{ formatDate(locationLog.startedAt) }} /
          {{ formatDate(locationLog.endedAt) }}
        </dd>

        <dd v-else>
          {{ formatDate(locationLog.startedAt) }}
        </dd>
      </div>

      <div class="flex gap-1">
        <dt>Latitude:</dt>
        <dd>{{ locationLog.lat }}</dd>
      </div>

      <div class="flex gap-1">
        <dt>Longitude:</dt>
        <dd>{{ locationLog.long }}</dd>
      </div>
    </dl>

    <LocationLogImageList :images="locationLog.imagesWithUrl" />
  </section>
</template>
