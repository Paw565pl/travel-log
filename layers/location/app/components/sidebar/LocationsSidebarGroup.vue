<script lang="ts" setup>
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useMapStore } from "@@/layers/location/app/stores/map-store";
import { ICONS } from "@/constants/icons";

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

const mapStore = useMapStore();
const listLocationsRouteNames = new Set(["dashboard", "dashboard-add"]);
</script>

<template>
  <div
    v-if="listLocationsRouteNames.has($route.name) && locations && locations.length > 0"
    class="px-2"
  >
    <SidebarSeparator class="mx-0" />
  </div>

  <SidebarGroup
    v-if="listLocationsRouteNames.has($route.name) && locations && locations.length > 0"
  >
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem v-for="location in locations" :key="location.id">
          <SidebarMenuButton
            as-child
            :is-active="$route.path === `/dashboard/location/${location.slug}`"
            :tooltip="location.name"
          >
            <NuxtLink
              :to="`/dashboard/location/${location.slug}`"
              @mouseenter="mapStore.activeLocation = location"
              @mouseleave="mapStore.activeLocation = null"
            >
              <Icon
                :name="ICONS.location"
                :class="{
                  'text-accent-foreground': location === mapStore.activeLocation,
                }"
              />
              <span>{{ location.name }}</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
