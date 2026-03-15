<script lang="ts" setup>
import DashboardSidebarSeparator from "@@/layers/location/app/components/sidebar/DashboardSidebarSeparator.vue";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";

const route = useRoute();

const visibleRouteNames = new Set([
  "dashboard-location-slug-logId",
  "dashboard-location-slug-logId-edit",
]);
const isVisible = computed(() => visibleRouteNames.has(route.name?.toString() ?? ""));

const handleDelete = () => {
  console.log("delete location log confirmed");
};
</script>

<template>
  <SidebarMenuItem v-if="isVisible">
    <SidebarMenuButton
      as-child
      tooltip="Location"
      :is-active="route.name === 'dashboard-location-slug'"
    >
      <NuxtLink :to="`/dashboard/location/${route.params.slug}`">
        <Icon :name="ICONS.location" />
        <span>Location</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>

  <DashboardSidebarSeparator v-if="isVisible" />

  <SidebarMenuItem v-if="isVisible">
    <SidebarMenuButton
      as-child
      tooltip="Edit Location Log"
      :is-active="route.name === 'dashboard-location-slug-logId-edit'"
    >
      <NuxtLink
        :to="`/dashboard/location/${route.params.slug}/${'logId' in route.params && route.params.logId}/edit`"
      >
        <Icon :name="ICONS.editLocation" />
        <span>Edit Location Log</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>

  <SidebarMenuItem v-if="isVisible">
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <SidebarMenuButton tooltip="Delete Location Log" :aria-disabled="false">
          <Icon :name="ICONS.deleteLocation" />
          <span>Delete Location Log</span>
        </SidebarMenuButton>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this location log and all
            associated images.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction as-child @click="handleDelete">
            <UiButton variant="destructive" class="dark:text-accent-foreground">Delete</UiButton>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </SidebarMenuItem>
</template>
