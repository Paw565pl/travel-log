<script lang="ts" setup>
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";
</script>

<template>
  <SidebarMenuItem v-if="$route.name.startsWith('dashboard-location-')">
    <SidebarMenuButton
      as-child
      :is-active="$route.name === 'dashboard-location-slug-add'"
      tooltip="Add Location Log"
    >
      <NuxtLink :to="`/dashboard/location/${$route.params.slug}/add`">
        <Icon :name="ICONS.addLocationLog" />
        <span>Add Location Log</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>

  <SidebarMenuItem v-if="$route.name.startsWith('dashboard-location-')">
    <SidebarMenuButton
      as-child
      :is-active="$route.name === 'dashboard-location-slug-edit'"
      tooltip="Edit Location"
    >
      <NuxtLink :to="`/dashboard/location/${$route.params.slug}/edit`">
        <Icon :name="ICONS.editLocation" />
        <span>Edit Location</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>
</template>
