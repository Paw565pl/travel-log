<script lang="ts" setup>
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";
</script>

<template>
  <SidebarMenuItem v-if="$route.name.startsWith('dashboard-location-')">
    <SidebarMenuButton
      as-child
      tooltip="Add Location Log"
      :is-active="$route.name === 'dashboard-location-slug-add'"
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
      tooltip="Edit Location"
      :is-active="$route.name === 'dashboard-location-slug-edit'"
    >
      <NuxtLink :to="`/dashboard/location/${$route.params.slug}/edit`">
        <Icon :name="ICONS.editLocation" />
        <span>Edit Location</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>
</template>
