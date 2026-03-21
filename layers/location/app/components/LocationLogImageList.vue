<script lang="ts" setup>
import { ICONS } from "@/constants/icons";

const { imageUrls } = defineProps<{
  readonly imageUrls: string[];
}>();

const route = useRoute();
</script>

<template>
  <div
    v-if="imageUrls.length > 0"
    class="flex shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-3 sm:pb-1"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <NuxtImg
      v-for="imageUrl in imageUrls"
      :key="imageUrl"
      :src="imageUrl"
      :alt="imageUrl"
      class="max-h-64 rounded-md object-cover"
    />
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
