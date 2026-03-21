<script lang="ts" setup>
import type { LocationLogImageEntityWithUrl } from "@@/layers/location/app/lib/db/schema/location-log-images";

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
import { ICONS } from "@/constants/icons";

const { images } = defineProps<{
  readonly images: LocationLogImageEntityWithUrl[];
}>();

const route = useRoute();

const handleDelete = (image: LocationLogImageEntityWithUrl) => {
  console.log("delete", image.key);
};
</script>

<template>
  <div
    v-if="images.length > 0"
    class="flex shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-3 sm:pb-1"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <div v-for="image in images" :key="image.id" class="relative">
      <NuxtImg :src="image.url" :alt="image.url" class="max-h-64 rounded-md object-cover" />

      <AlertDialog>
        <AlertDialogTrigger as-child>
          <UiButton
            size="icon-sm"
            variant="destructive"
            class="absolute top-2 right-2 opacity-30 transition-opacity hover:opacity-100"
          >
            <Icon :name="ICONS.deleteLocationLogImage" />
          </UiButton>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this location log image.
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
    </div>
  </div>

  <NuxtLink
    v-else
    class="mt-4 space-y-1"
    :to="`/dashboard/location/${route.params.slug}/${'logId' in route.params && (route.params.logId as string)}/images`"
  >
    <UiButton>
      Add Image
      <Icon :name="ICONS.addLocationLogImage" />
    </UiButton>
  </NuxtLink>
</template>
