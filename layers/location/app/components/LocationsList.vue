<script lang="ts" setup>
import { ICONS } from "@/constants/icons";
import { useActiveLocationStore } from "@@/layers/location/app/stores/active-location-store";

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, isFetching, error, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

if (error.value) throw error.value;

const activeLocationStore = useActiveLocationStore();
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
    <UiCard
      v-for="location in locations"
      :key="location.id"
      class="min-h-48 min-w-64 cursor-pointer"
      :class="{
        'border-accent-foreground': location === activeLocationStore.activeLocation,
      }"
      @mouseenter="activeLocationStore.setActiveLocation(location)"
      @mouseleave="activeLocationStore.setActiveLocation(null)"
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
  </section>

  <section v-else class="space-y-2">
    <p>Add a location to get started</p>

    <NuxtLink to="/dashboard/add">
      <UiButton>
        Add Location
        <Icon :name="ICONS.addLocation" />
      </UiButton>
    </NuxtLink>
  </section>
</template>
