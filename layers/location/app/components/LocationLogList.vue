<script lang="ts" setup>
import { formatDate, truncateText } from "#imports";
import { ICONS } from "@/constants/icons";
import type { LocationEntityWithLogs } from "@@/layers/location/app/lib/db/schema/locations";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

const { locationWithLogs, isLoading } = defineProps<{
  locationWithLogs: LocationEntityWithLogs;
  isLoading: boolean;
}>();

const mapStore = useMapStore();
effect(() => mapStore.setLocationLogsMapPoints(locationWithLogs));
</script>

<template>
  <section
    v-if="isLoading || !locationWithLogs"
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
    v-else-if="locationWithLogs.logs.length > 0"
    class="flex shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-3 sm:pb-1"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <NuxtLink
      v-for="log in locationWithLogs.logs"
      :key="log.id"
      :to="`/dashboard/location/${locationWithLogs.slug}/logs/${log.id}`"
      class="min-h-24 min-w-64 cursor-pointer"
    >
      <UiCard
        class="size-full"
        :class="{
          'border-accent-foreground': log === mapStore.activeMapPoint,
        }"
        @mouseenter="mapStore.activeMapPoint = log"
        @mouseleave="mapStore.activeMapPoint = null"
      >
        <UiCardHeader>
          <UiCardTitle class="flex justify-between gap-2">
            <span>
              {{ truncateText(log.name, 50) }}
            </span>

            <span class="text-xs text-muted-foreground">
              <span v-if="log.startedAt !== log.endedAt">
                {{ formatDate(log.startedAt) }} / {{ formatDate(log.endedAt) }}
              </span>

              <span v-else>
                {{ formatDate(log.startedAt) }}
              </span>
            </span>
          </UiCardTitle>
          <UiCardDescription as="div">
            <dl>
              <div class="flex gap-1">
                <dt>Latitude:</dt>
                <dd>{{ log.lat }}</dd>
              </div>

              <div class="flex gap-1">
                <dt>Longitude:</dt>
                <dd>{{ log.long }}</dd>
              </div>
            </dl>
          </UiCardDescription>
        </UiCardHeader>
        <UiCardContent v-if="log.description" class="flex-1 break-all">
          {{ truncateText(log.description, 100) }}
        </UiCardContent>
      </UiCard>
    </NuxtLink>
  </section>

  <section v-else class="mt-4 space-y-1">
    <p class="text-sm italic">Add a location log to get started</p>

    <NuxtLink :to="`/dashboard/location/${locationWithLogs.slug}/add`">
      <UiButton>
        Add Location Log
        <Icon :name="ICONS.addLocationLog" />
      </UiButton>
    </NuxtLink>
  </section>
</template>
