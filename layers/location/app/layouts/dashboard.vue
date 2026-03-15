<script lang="ts" setup>
import "vue-sonner/style.css";
import DashboardSidebar from "@@/layers/location/app/components/sidebar/DashboardSidebar.vue";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SIDEBAR_COOKIE_NAME } from "@/components/ui/sidebar/utils";
import { Toaster } from "@/components/ui/sonner";

const route = useRoute();

const sidebarDefaultOpenValue = useCookie(SIDEBAR_COOKIE_NAME);
const isSidebarDefaultOpen = computed(() => sidebarDefaultOpenValue.value?.toString() === "true");

const mapRowRouteNames = new Set([
  "dashboard-add",
  "dashboard-location-slug-edit",
  "dashboard-location-slug-add",
  "dashboard-location-slug-logId-edit",
]);
const isFlexRow = computed(() => mapRowRouteNames.has(route.name?.toString() ?? ""));
</script>

<template>
  <div class="flex min-h-screen flex-col text-pretty antialiased">
    <SidebarProvider :default-open="isSidebarDefaultOpen" class="flex-col">
      <Navbar>
        <template #mobile-sidebar-trigger>
          <SidebarTrigger class="md:hidden" />
        </template>
      </Navbar>

      <div class="flex flex-1">
        <DashboardSidebar />

        <main
          class="mx-auto flex flex-1 flex-col gap-2 overflow-hidden p-2 sm:p-4"
          :class="{
            'md:flex-row': isFlexRow,
          }"
        >
          <slot />
          <MapLocationsMap />
        </main>
      </div>

      <Toaster />
    </SidebarProvider>
  </div>
</template>
