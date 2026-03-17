<script lang="ts" setup>
import DashboardSidebarSeparator from "@@/layers/location/app/components/sidebar/DashboardSidebarSeparator.vue";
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
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ICONS } from "@/constants/icons";

const route = useRoute();

const visibleRouteNames = new Set([
  "dashboard-location-slug-logId",
  "dashboard-location-slug-logId-edit",
]);
const isVisible = computed(() => visibleRouteNames.has(route.name?.toString() ?? ""));

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { mutate: deleteLocationLog, isPending } = useDeleteUserLocationLog(
  () => route.params.slug as string,
  () => ("logId" in route.params ? (route.params.logId as string) : ""),
  userId,
);

const handleDelete = () => {
  deleteLocationLog(undefined, {
    onSuccess: async () => {
      toast.success("Location log deleted successfully!");
      await navigateTo(`/dashboard/location/${route.params.slug}`);
    },
    onError: () => {
      toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <DashboardSidebarSeparator v-if="isVisible" />

  <SidebarGroup v-if="isVisible">
    <SidebarGroupContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            tooltip="Manage Images"
            :is-active="route.name === 'dashboard-location-slug-logId-images'"
            :aria-disabled="isPending"
          >
            <NuxtLink
              :to="`/dashboard/location/${route.params.slug}/${'logId' in route.params && route.params.logId}/images`"
            >
              <Icon :name="ICONS.locationLogImage" />
              <span>Manage Images</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            tooltip="Edit Location Log"
            :is-active="route.name === 'dashboard-location-slug-logId-edit'"
            :aria-disabled="isPending"
          >
            <NuxtLink
              :to="`/dashboard/location/${route.params.slug}/${'logId' in route.params && route.params.logId}/edit`"
            >
              <Icon :name="ICONS.editLocation" />
              <span>Edit Location Log</span>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <AlertDialog>
            <AlertDialogTrigger as-child>
              <SidebarMenuButton tooltip="Delete Location Log" :aria-disabled="isPending">
                <Icon :name="ICONS.deleteLocation" />
                <span>Delete Location Log</span>
              </SidebarMenuButton>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this location log and
                  all associated images.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction as-child @click="handleDelete">
                  <UiButton variant="destructive" class="dark:text-accent-foreground"
                    >Delete</UiButton
                  >
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
</template>
