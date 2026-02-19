<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, isFetching, error, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

effect(() => {
  if (error.value) throw error.value;
});

effect(() => {
  if (locations.value) mapStore.locations = locations.value;
});
</script>

<template>
  <h2 class="mb-2 text-2xl">Your Locations</h2>

  <section
    v-if="isFetching || !locations"
    class="flex gap-2 pb-2 sm:gap-3"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <UiSkeleton v-for="n in 4" :key="n" class="min-h-48 min-w-64" />
  </section>

  <section
    v-else-if="locations.length > 0"
    class="flex shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-3 sm:pb-1"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <NuxtLink
      v-for="location in locations"
      :key="location.id"
      :to="`/dashboard/location/${location.slug}`"
      class="min-h-48 min-w-64 cursor-pointer"
    >
      <UiCard
        class="size-full"
        :class="{
          'border-accent-foreground': location === mapStore.activeLocation,
        }"
        @mouseenter="mapStore.activeLocation = location"
        @mouseleave="mapStore.activeLocation = null"
      >
        <UiCardHeader>
          <UiCardTitle>{{ location.name }}</UiCardTitle>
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
        <UiCardContent class="flex-1 break-all">
          {{ location.description ?? "No description" }}
        </UiCardContent>
        <UiCardFooter>Footer</UiCardFooter>
      </UiCard>
    </NuxtLink>
  </section>

  <section v-else class="space-y-1">
    <p class="text-sm italic">Add a location to get started</p>

    <NuxtLink to="/dashboard/add">
      <UiButton>
        Add Location
        <Icon :name="ICONS.addLocation" />
      </UiButton>
    </NuxtLink>
  </section>
</template>
