<script lang="ts" setup>
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { LocationEntity } from "@@/layers/location/app/lib/db/schema/locations";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import type { MglMarker } from "@indoorequal/vue-maplibre-gl";

type MglMarkerProps = Omit<InstanceType<typeof MglMarker>["$props"], "coordinates">;
interface Props extends /* @vue-ignore */ MglMarkerProps {
  readonly location: LocationEntity;
}

const { location, ...mglMarkerProps } = defineProps<Props>();

const mapStore = useMapStore();
</script>

<template>
  <MglMarker
    v-bind="mglMarkerProps"
    :coordinates="{
      lat: location.lat,
      lng: location.long,
    }"
  >
    <template #marker>
      <TooltipProvider>
        <Tooltip :open="mapStore.activeLocation === location">
          <TooltipTrigger as-child>
            <!-- neccessary to fix hydration error -->
            <!-- tabler:map-pin-filled -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              class="size-6.5 text-primary/90"
              :class="{
                'text-accent-foreground': location === mapStore.activeLocation,
              }"
              @mouseenter="mapStore.activeLocation = location"
              @mouseleave="mapStore.activeLocation = null"
            >
              <path
                fill="currentColor"
                d="M18.364 4.636a9 9 0 0 1 .203 12.519l-.203.21l-4.243 4.242a3 3 0 0 1-4.097.135l-.144-.135l-4.244-4.243A9 9 0 0 1 18.364 4.636M12 8a3 3 0 1 0 0 6a3 3 0 0 0 0-6"
              />
            </svg>
          </TooltipTrigger>
          <TooltipContent>
            {{ location.name }}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </template>

    <MglPopup>
      <div class="flex flex-col">
        <h3 class="text-xl">{{ location.name }}</h3>
        <p v-if="location.description">{{ location.description }}</p>
        <NuxtLink :to="`/dashboard/location/${location.slug}`" class="mt-2 self-end">
          <UiButton variant="outline" size="sm">View Location</UiButton>
        </NuxtLink>
      </div>
    </MglPopup>
  </MglMarker>
</template>

<style>
@reference "@/assets/css/main.css";

.maplibregl-popup-content {
  @apply bg-card text-card-foreground;
}

.maplibregl-popup-close-button {
  @apply px-2;
}

.maplibregl-popup-anchor-bottom .maplibregl-popup-tip,
.maplibregl-popup-anchor-bottom-right .maplibregl-popup-tip,
.maplibregl-popup-anchor-bottom-left .maplibregl-popup-tip {
  @apply border-t-card;
}

.maplibregl-popup-anchor-top .maplibregl-popup-tip,
.maplibregl-popup-anchor-top-right .maplibregl-popup-tip,
.maplibregl-popup-anchor-top-left .maplibregl-popup-tip {
  @apply border-b-card;
}

.maplibregl-popup-anchor-left .maplibregl-popup-tip {
  @apply border-r-card;
}

.maplibregl-popup-anchor-right .maplibregl-popup-tip {
  @apply border-l-card;
}
</style>
