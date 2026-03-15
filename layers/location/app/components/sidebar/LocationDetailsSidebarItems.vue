<script lang="ts" setup>
import { toast } from "vue-sonner";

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
  "dashboard-location-slug-add",
  "dashboard-location-slug-edit",
  "dashboard-location-slug",
]);
const isVisible = computed(() => visibleRouteNames.has(route.name?.toString() ?? ""));

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { mutate: deleteLocation, isPending } = useDeleteUserLocation(
  () => route.params.slug as string,
  userId,
);

const handleDelete = () => {
  deleteLocation(undefined, {
    onSuccess: async () => {
      toast.success("Location deleted successfully!");
      await navigateTo("/dashboard");
    },
    onError: () => {
      toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <SidebarMenuItem v-if="isVisible">
    <SidebarMenuButton
      as-child
      tooltip="Edit Location"
      :is-active="route.name === 'dashboard-location-slug-edit'"
      :aria-disabled="isPending"
    >
      <NuxtLink :to="`/dashboard/location/${route.params.slug}/edit`">
        <Icon :name="ICONS.editLocation" />
        <span>Edit Location</span>
      </NuxtLink>
    </SidebarMenuButton>
  </SidebarMenuItem>

  <SidebarMenuItem v-if="isVisible">
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <SidebarMenuButton tooltip="Delete Location" :aria-disabled="isPending">
          <Icon :name="ICONS.deleteLocation" />
          <span>Delete Location</span>
        </SidebarMenuButton>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this location and all
            associated logs and images.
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
