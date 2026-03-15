<script lang="ts" setup>
import type { Marker } from "maplibre-gl";

import { CENTER_LOCATION } from "@@/layers/location/app/constants/map";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const mapStore = useMapStore();

const handleDragEnd = ({ target }: { target: Marker }) => {
  if (mapStore.selectMapPointLngLat) {
    mapStore.selectMapPointLngLat = {
      lat: target.getLngLat().lat,
      long: target.getLngLat().lng,
    };
  }
};
</script>

<template>
  <MglMarker
    draggable
    :coordinates="{
      lat: mapStore.selectMapPointLngLat?.lat ?? CENTER_LOCATION.lat,
      lng: mapStore.selectMapPointLngLat?.long ?? CENTER_LOCATION.lng,
    }"
    @dragend="handleDragEnd"
  >
    <template #marker>
      <TooltipProvider>
        <Tooltip :open="true">
          <TooltipTrigger as-child>
            <!-- neccessary to fix hydration error -->
            <!-- tabler:map-pin-filled -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              class="z-10 size-7.5 text-muted-foreground"
            >
              <path
                fill="currentColor"
                d="M18.364 4.636a9 9 0 0 1 .203 12.519l-.203.21l-4.243 4.242a3 3 0 0 1-4.097.135l-.144-.135l-4.244-4.243A9 9 0 0 1 18.364 4.636M12 8a3 3 0 1 0 0 6a3 3 0 0 0 0-6"
              />
            </svg>
          </TooltipTrigger>
          <TooltipContent> Drag to your desired location </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </template>
  </MglMarker>
</template>
