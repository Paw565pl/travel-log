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

const { data: locations, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

const listLocationsRouteNames = new Set(["dashboard", "dashboard-add"]);
const isVisible = computed(
  () =>
    (listLocationsRouteNames.has(route.name?.toString() ?? "") &&
      locations.value &&
      locations.value.length > 0) ??
    false,
);
</script>

<template>
  <DashboardSidebarSeparator v-if="isVisible" />

  <SidebarGroup v-if="isVisible">
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem v-for="location in locations" :key="location.id">
          <SidebarMenuButton
            as-child
            :tooltip="location.name"
            :is-active="route.path === `/dashboard/location/${location.slug}`"
          >
            <NuxtLink
              :to="`/dashboard/location/${location.slug}`"
              @mouseenter="mapStore.activeMapPoint = location"
              @mouseleave="mapStore.activeMapPoint = null"
            >
              <Icon
                :name="ICONS.location"
                :class="{
                  'text-accent-foreground': mapStore.isActiveMapPoint(location),
                }"
              />
              <span class="truncate">{{ location.name }}</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
