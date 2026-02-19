<script setup lang="ts">
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";
import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";
import LocationDetailsSidebarItems from "@@/layers/location/app/components/sidebar/LocationDetailsSidebarItems.vue";
import LocationsSidebarGroup from "@@/layers/location/app/components/sidebar/LocationsSidebarGroup.vue";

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

const items = [
  {
    title: "Locations",
    url: "/dashboard",
    iconName: ICONS.locations,
  },
  {
    title: "Add Location",
    url: "/dashboard/add",
    iconName: ICONS.addLocation,
  },
] as const;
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
            <SidebarMenuItem v-for="item in items" :key="item.title">
              <SidebarMenuButton
                as-child
                :is-active="$route.path === item.url"
                :tooltip="item.title"
              >
                <NuxtLink :to="item.url">
                  <Icon :name="item.iconName" />
                  <span>{{ item.title }}</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <LocationDetailsSidebarItems />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <LocationsSidebarGroup />

      <div class="px-2 md:hidden">
        <SidebarSeparator class="mx-0" />
      </div>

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
