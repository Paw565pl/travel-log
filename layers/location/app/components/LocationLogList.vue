<script lang="ts" setup>
import type { LocationEntityWithLogs } from "@@/layers/location/app/lib/db/schema/locations";

import { formatDate, truncateText } from "#imports";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

import { ICONS } from "@/constants/icons";

const { locationWithLogs, isLoading } = defineProps<{
  locationWithLogs: LocationEntityWithLogs;
  isLoading: boolean;
}>();

const mapStore = useMapStore();
</script>

<template>
  <HorizontalScrollableGrid v-if="isLoading || !locationWithLogs">
    <UiSkeleton v-for="n in 8" :key="n" class="min-h-48 min-w-64" />
  </HorizontalScrollableGrid>

  <HorizontalScrollableGrid v-else-if="locationWithLogs.logs.length > 0">
    <NuxtLink
      v-for="log in locationWithLogs.logs"
      :key="log.id"
      :to="`/dashboard/location/${locationWithLogs.slug}/${log.id}`"
      class="min-h-24 min-w-64 cursor-pointer"
    >
      <UiCard
        class="size-full"
        :class="{
          'border-accent-foreground': mapStore.isActiveMapPoint(log),
        }"
        @mouseenter="mapStore.activeMapPoint = log"
        @mouseleave="mapStore.activeMapPoint = null"
      >
        <UiCardHeader>
          <UiCardTitle class="flex justify-between gap-2">
            <span>
              {{ truncateText(log.name, 50) }}
            </span>
          </UiCardTitle>

          <UiCardDescription as="div">
            <dl>
              <div class="flex gap-1">
                <dt>Date:</dt>
                <dd v-if="log.startedAt !== log.endedAt">
                  {{ formatDate(log.startedAt) }} /
                  {{ formatDate(log.endedAt) }}
                </dd>

                <dd v-else>
                  {{ formatDate(log.startedAt) }}
                </dd>
              </div>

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
  </HorizontalScrollableGrid>

  <section v-else class="mt-4 space-y-1">
    <p class="text-sm italic">Add a location log to get started</p>

    <UiButton as-child>
      <NuxtLink :to="`/dashboard/location/${locationWithLogs.slug}/add`">
        Add Location Log
        <Icon :name="ICONS.addLocationLog" />
      </NuxtLink>
    </UiButton>
  </section>
</template>
