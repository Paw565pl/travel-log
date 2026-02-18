<script lang="ts" setup>
import { CENTER_LOCATION } from "@@/layers/location/app/constants/map";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import { LngLatBounds } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const colorMode = useColorMode();

const lightStyle = "https://tiles.openfreemap.org/styles/liberty";
const darkStyle = "/styles/map-dark.json";
const style = computed(() => (colorMode.value === "dark" ? darkStyle : lightStyle));

const mapInstance = useMglMap();
const mapStore = useMapStore();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations } = useFetchUserLocations(userId);
const locationsBounds = computed(() => {
  const firstLocation = locations.value?.at(0);
  if (!locations.value || !firstLocation) return new LngLatBounds(CENTER_LOCATION);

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

  return bounds;
});

effect(() => {
  if (!mapStore.selectLocationLngLat) {
    mapInstance.map?.fitBounds(locationsBounds.value, {
      padding: 50,
    });
  }
});

watch(
  () => mapStore.selectLocationLngLat,
  (newValue, oldValue) => {
    const zoom = oldValue ? undefined : 6;

    if (newValue) {
      console.log("z", zoom);

      mapInstance.map?.flyTo({
        center: {
          lng: newValue.long,
          lat: newValue.lat,
        },
        speed: 0.8,
        zoom,
      });
    }
  },
);

effect(() => {
  if (mapStore.shouldFlyTo) {
    if (mapStore.activeLocation) {
      mapInstance.map?.flyTo({
        center: {
          lng: mapStore.activeLocation.long,
          lat: mapStore.activeLocation.lat,
        },
        zoom: 2,
        speed: 0.8,
      });
    } else if (mapStore.selectLocationLngLat) {
      mapInstance.map?.flyTo({
        center: {
          lng: mapStore.selectLocationLngLat.long,
          lat: mapStore.selectLocationLngLat.lat,
        },
        zoom: 2,
        speed: 0.8,
      });
    } else {
      mapInstance.map?.fitBounds(locationsBounds.value, {
        padding: 50,
        zoom: 1,
        speed: 1,
      });
    }
  }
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
        <LocationMapMarker v-for="location in locations" :key="location.id" :location="location" />
        <LocationSelectMapMarker v-if="mapStore.selectLocationLngLat" />

        <MglNavigationControl />
      </MglMap>
    </section>
  </ClientOnly>
</template>

<style>
@reference "@/assets/css/main.css";

.maplibregl-map {
  @apply rounded-md;
}
</style>
