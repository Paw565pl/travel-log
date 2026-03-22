<script lang="ts" setup>
import { truncateText } from "#imports";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

import { ICONS } from "@/constants/icons";

const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, isFetching, error, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

watchEffect(() => {
  if (error.value) throw createFetchError(error.value);
});

watchEffect(() => {
  if (locations.value) mapStore.setLocationsMapPoints(locations.value);
});
</script>

<template>
  <h2 class="mb-2 text-2xl">Your Locations</h2>

  <HorizontalScrollableGrid v-if="isFetching || !locations">
    <UiSkeleton v-for="n in 8" :key="n" class="min-h-48 min-w-64" />
  </HorizontalScrollableGrid>

  <HorizontalScrollableGrid v-else-if="locations.length > 0">
    <NuxtLink
      v-for="location in locations"
      :key="location.id"
      :to="`/dashboard/location/${location.slug}`"
      class="min-h-24 min-w-64 cursor-pointer"
    >
      <UiCard
        class="size-full"
        :class="{
          'border-accent-foreground': mapStore.isActiveMapPoint(location),
        }"
        @mouseenter="mapStore.activeMapPoint = location"
        @mouseleave="mapStore.activeMapPoint = null"
      >
        <UiCardHeader>
          <UiCardTitle>{{ truncateText(location.name, 50) }}</UiCardTitle>
          <UiCardDescription as="div">
            <dl>
              <div class="flex gap-1">
                <dt>Latitude:</dt>
                <dd>{{ location.lat }}</dd>
              </div>

              <div class="flex gap-1">
                <dt>Longitude:</dt>
                <dd>{{ location.long }}</dd>
              </div>
            </dl>
          </UiCardDescription>
        </UiCardHeader>
        <UiCardContent v-if="location.description" class="flex-1 break-all">
          {{ truncateText(location.description, 100) }}
        </UiCardContent>
      </UiCard>
    </NuxtLink>
  </HorizontalScrollableGrid>

  <section v-else class="space-y-1">
    <p class="text-sm italic">Add a location to get started</p>

    <UiButton as-child>
      <NuxtLink to="/dashboard/add">
        Add Location
        <Icon :name="ICONS.addLocation" />
      </NuxtLink>
    </UiButton>
  </section>
</template>
