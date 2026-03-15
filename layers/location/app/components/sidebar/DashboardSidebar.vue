<script setup lang="ts">
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";
import DashboardSidebarSeparator from "@@/layers/location/app/components/sidebar/DashboardSidebarSeparator.vue";
import LocationDetailsSidebarItems from "@@/layers/location/app/components/sidebar/LocationDetailsSidebarItems.vue";
import LocationLogDetailsSidebarItems from "@@/layers/location/app/components/sidebar/LocationLogDetailsSidebarItems.vue";
import LocationLogsSidebarGroup from "@@/layers/location/app/components/sidebar/LocationLogsSidebarGroup.vue";
import LocationsSidebarGroup from "@@/layers/location/app/components/sidebar/LocationsSidebarGroup.vue";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";

const route = useRoute();
const { csrf } = useCsrf();

const handleSignOut = async () =>
  await authClient.signOut({
    fetchOptions: {
      onSuccess: async () => {
        await navigateTo("/");
      },
      headers: {
        "csrf-token": csrf,
      },
    },
  });

const addLocationRouteNames = new Set(["dashboard", "dashboard-add"]);
</script>

<template>
  <Sidebar collapsible="icon" class="sticky top-0 h-[min(100%,100vh)]">
    <SidebarHeader class="hidden py-4 md:block">
      <SidebarMenuButton as-child tooltip="Expand sidebar" class="w-8">
        <SidebarTrigger />
      </SidebarMenuButton>
    </SidebarHeader>

    <SidebarContent class="py-6 md:py-0">
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                as-child
                :is-active="route.name === 'dashboard'"
                tooltip="Locations"
              >
                <NuxtLink to="/dashboard">
                  <Icon :name="ICONS.locations" />
                  <span>Locations</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem v-if="addLocationRouteNames.has(route.name?.toString() ?? '')">
              <SidebarMenuButton
                as-child
                tooltip="Add Location"
                :is-active="route.name === 'dashboard-add'"
              >
                <NuxtLink to="/dashboard/add">
                  <Icon :name="ICONS.addLocation" />
                  <span>Add Location</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <LocationDetailsSidebarItems />

            <LocationLogDetailsSidebarItems />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <LocationLogsSidebarGroup />

      <LocationsSidebarGroup />

      <DashboardSidebarSeparator class="md:hidden" />

      <SidebarGroup class="flex md:hidden">
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Sign out" @click="handleSignOut">
                <Icon :name="ICONS.signOut" />
                <span>Sign Out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</template>
