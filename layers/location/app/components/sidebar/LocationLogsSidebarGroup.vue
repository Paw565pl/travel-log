<script lang="ts" setup>
import DashboardSidebarSeparator from "@@/layers/location/app/components/sidebar/DashboardSidebarSeparator.vue";
import { useMapStore } from "@@/layers/location/app/stores/map-store";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";

const mapStore = useMapStore();
const route = useRoute();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const isEnabled = computed(() => !!route.params.slug);
const { data: location, suspense } = useFetchUserLocationDetails(
  () => route.params.slug as string,
  userId,
  isEnabled,
);
onServerPrefetch(async () => {
  if (isEnabled.value) await suspense();
});

const visibleRouteNames = new Set([
  "dashboard-location-slug-add",
  "dashboard-location-slug-edit",
  "dashboard-location-slug",
]);
const isVisible = computed(() => visibleRouteNames.has(route.name?.toString() ?? ""));
const isLogsListVisible = computed(
  () => (isVisible.value && location.value && location.value.logs.length > 0) ?? false,
);
</script>

<template>
  <DashboardSidebarSeparator v-if="isVisible" />

  <SidebarGroup v-if="isVisible">
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            tooltip="Add Location Log"
            :is-active="route.name === 'dashboard-location-slug-add'"
          >
            <NuxtLink :to="`/dashboard/location/${route.params.slug}/add`">
              <Icon :name="ICONS.addLocationLog" />
              <span>Add Location Log</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>

  <DashboardSidebarSeparator v-if="isLogsListVisible" />

  <SidebarGroup v-if="isLogsListVisible">
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem v-for="log in location?.logs" :key="log.id">
          <SidebarMenuButton
            as-child
            :tooltip="log.name"
            :is-active="route.path === `/dashboard/location/${location?.slug}/logs/${log.id}`"
          >
            <NuxtLink
              :to="`/dashboard/location/${location?.slug}/${log.id}`"
              @mouseenter="mapStore.activeMapPoint = log"
              @mouseleave="mapStore.activeMapPoint = null"
            >
              <Icon
                :name="ICONS.locationLog"
                :class="{
                  'text-accent-foreground': mapStore.isActiveMapPoint(log),
                }"
              />
              <span class="truncate">{{ log.name }}</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
