<script lang="ts" setup>
import { CENTER_LOCATION } from "@@/layers/location/app/constants/map";
import { LngLatBounds } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const colorMode = useColorMode();

const lightStyle = "https://tiles.openfreemap.org/styles/liberty";
const darkStyle = "/styles/map-dark.json";
const style = computed(() => (colorMode.value === "dark" ? darkStyle : lightStyle));

const mapInstance = useMglMap();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations } = useFetchUserLocations(userId);

effect(() => {
  const firstLocation = locations.value?.at(0);
  if (!locations.value || !firstLocation) return;

  const startingBounds = new LngLatBounds({
    lat: firstLocation.lat,
    lng: firstLocation.long,
  });
  const bounds = locations.value.reduce(
    (bounds, location) =>
      bounds.extend({
        lat: location.lat,
        lng: location.long,
      }),
    startingBounds,
  );

  mapInstance.map?.fitBounds(bounds, {
    padding: 50,
  });
});
</script>

<template>
  <ClientOnly>
    <template #fallback>
      <UiSkeleton class="flex-1" />
    </template>

    <section class="relative flex-1">
      <UiSkeleton v-if="!mapInstance.isLoaded" class="absolute z-10 size-full" />

      <MglMap :map-style="style" :center="CENTER_LOCATION" :zoom="4">
        <MglMarker
          v-for="location in locations"
          :key="location.id"
          :coordinates="{
            lat: location.lat,
            lng: location.long,
          }"
        >
          <template #marker>
            <LocationMapMarker :tooltip-content="location.name" />
          </template>
        </MglMarker>

        <MglNavigationControl />
      </MglMap>
    </section>
  </ClientOnly>
</template>

<style lang="css">
.maplibregl-map {
  border-radius: var(--radius-md);
}
</style>
