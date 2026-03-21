<script lang="ts" setup>
import type { MglEvent } from "@indoorequal/vue-maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";
import { CENTER_LOCATION } from "@@/layers/location/app/constants/map";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import { LngLatBounds } from "maplibre-gl";

const colorMode = useColorMode();

const lightStyle = "https://tiles.openfreemap.org/styles/liberty";
const darkStyle = "/styles/map-dark.json";
const style = computed(() => (colorMode.value === "dark" ? darkStyle : lightStyle));

const mapInstance = useMglMap();
const mapStore = useMapStore();

const mapPoints = computed(() => mapStore.mapPoints);
const mapPointsBounds = computed(() => {
  const firstMapPoint = mapPoints.value?.at(0);
  if (!mapPoints.value || !firstMapPoint) return new LngLatBounds().extend(CENTER_LOCATION);

  const startingBounds = new LngLatBounds().extend({
    lat: firstMapPoint.lat,
    lng: firstMapPoint.long,
  });
  const bounds = mapPoints.value.reduce(
    (bounds, location) =>
      bounds.extend({
        lat: location.lat,
        lng: location.long,
      }),
    startingBounds,
  );

  return bounds;
});

watch([mapPointsBounds, () => mapInstance.isLoaded], ([mapPointsBounds, isMapLoaded]) => {
  if (mapStore.selectMapPointLngLat || !isMapLoaded) return;

  mapInstance.map?.fitBounds(mapPointsBounds, {
    padding: 50,
    maxZoom: 10,
  });
});

watch(
  [() => mapStore.selectMapPointLngLat, () => mapInstance.isLoaded],
  ([newPoint, isMapLoaded], [oldPoint]) => {
    if (!newPoint || !isMapLoaded) return;

    const zoom = oldPoint ? undefined : 10;
    mapInstance.map?.flyTo({
      center: {
        lng: newPoint.long,
        lat: newPoint.lat,
      },
      zoom,
    });
  },
);

const handleDoubleClick = ({
  event: {
    lngLat: { lat, lng },
  },
}: MglEvent<"dblclick">) => {
  if (mapStore.selectMapPointLngLat) {
    mapStore.selectMapPointLngLat = {
      lat: lat,
      long: lng,
    };
  }
};
</script>

<template>
  <ClientOnly>
    <template #fallback>
      <UiSkeleton class="flex-1" />
    </template>

    <section class="relative min-h-96 flex-1">
      <UiSkeleton v-if="!mapInstance.isLoaded" class="absolute z-10 size-full" />

      <MglMap
        :map-style="style"
        :center="CENTER_LOCATION"
        :zoom="4"
        @map:dblclick="handleDoubleClick"
      >
        <MapLocationMapMarker
          v-for="location in mapPoints"
          :key="location.id"
          :map-point="location"
        />
        <MapLocationSelectMapMarker v-if="mapStore.selectMapPointLngLat" />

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
