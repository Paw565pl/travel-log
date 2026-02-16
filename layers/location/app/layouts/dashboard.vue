<script lang="ts" setup>
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SIDEBAR_COOKIE_NAME } from "@/components/ui/sidebar/utils";
import "vue-sonner/style.css";
import { Toaster } from "@/components/ui/sonner";

const sidebarDefaultOpenValue = useCookie(SIDEBAR_COOKIE_NAME);
const isSidebarDefaultOpen = computed(() => sidebarDefaultOpenValue.value?.toString() === "true");
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SidebarProvider :default-open="isSidebarDefaultOpen" class="flex-col">
      <Navbar>
        <template #mobile-sidebar-trigger>
          <SidebarTrigger class="md:hidden" />
        </template>
      </Navbar>

      <div class="flex flex-1">
        <DashboardSidebar />

        <main class="container mx-auto flex flex-1 flex-col gap-4 p-2 sm:px-4 sm:py-6">
          <slot />
          <LocationsMap />
        </main>
      </div>

      <Toaster />
    </SidebarProvider>
  </div>
</template>
