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
import { useMapStore } from "@@/layers/location/app/stores/map-store";

const { csrf } = useCsrf();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { data: locations, suspense } = useFetchUserLocations(userId);
onServerPrefetch(async () => await suspense());

const mapStore = useMapStore();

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

const listLocationsPaths = new Set(["/dashboard", "/dashboard/add"]);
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

            <LocationDetailsSidebarItems v-if="$route.path.startsWith('/dashboard/location/')" />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <div
        v-if="listLocationsPaths.has($route.path) && locations && locations.length > 0"
        class="px-2"
      >
        <SidebarSeparator class="mx-0" />
      </div>

      <SidebarGroup v-if="listLocationsPaths.has($route.path) && locations && locations.length > 0">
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
