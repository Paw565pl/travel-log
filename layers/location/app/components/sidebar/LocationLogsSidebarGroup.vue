<script lang="ts" setup>
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";
import DashboardSidebarSeparator from "@@/layers/location/app/components/sidebar/DashboardSidebarSeparator.vue";
</script>

<template>
  <DashboardSidebarSeparator v-if="$route.name.startsWith('dashboard-location-slug')" />

  <SidebarGroup v-if="$route.name.startsWith('dashboard-location-slug')">
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            tooltip="Add Location Log"
            :is-active="$route.name === 'dashboard-location-slug-add'"
          >
            <NuxtLink :to="`/dashboard/location/${$route.params.slug}/logs/add`">
              <Icon :name="ICONS.addLocationLog" />
              <span>Add Location Log</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
