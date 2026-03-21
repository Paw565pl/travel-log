<script lang="ts" setup>
import {
  MAX_IMAGE_SIZE_IN_BYTES,
  validImageContentTypes,
} from "@@/layers/location/app/constants/image";
import { toast } from "vue-sonner";

const route = useRoute();

const { data: session } = await useSsrSession();
const userId = computed(() => session.value?.user.id ?? "");

const { mutate: createLocationLogImage, isPending } = useCreateLocationLogImage(
  route.params.slug as string,
  "logId" in route.params ? (route.params.logId as string) : "",
  userId,
);

const file = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const imageInput = useTemplateRef<HTMLInputElement>("imageInput");

const handleImageSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const selectedFile = target.files?.item(0);

  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);

  if (
    !selectedFile ||
    selectedFile.size > MAX_IMAGE_SIZE_IN_BYTES ||
    !validImageContentTypes.has(selectedFile.type)
  ) {
    target.value = "";
    file.value = null;
    previewUrl.value = null;

    return;
  }

  file.value = selectedFile;
  previewUrl.value = URL.createObjectURL(selectedFile);
};

const handleUpload = async () => {
  if (!file.value || !previewUrl.value) return;

  createLocationLogImage(file.value, {
    onSuccess: () => {
      if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);

      file.value = null;
      previewUrl.value = null;
      if (imageInput.value) imageInput.value.value = "";

      toast.success("Image uploaded successfully!");
    },
    onError: () => {
      toast.error("Something went wrong! Please try again later.");
    },
  });
};
</script>

<template>
  <h2 class="mb-2 text-2xl">Manage Images</h2>

  <section class="max-w-64 space-y-2">
    <div class="flex h-32 w-full items-center justify-center bg-secondary p-1">
      <NuxtImg
        v-if="previewUrl"
        :src="previewUrl"
        alt="upload preview"
        class="h-full object-cover"
      />
      <p v-else class="text-center text-primary">
        Select an image (MAX {{ MAX_IMAGE_SIZE_IN_BYTES / (1024 * 1024) }} MB)
      </p>
    </div>

    <UiInput
      id="picture"
      ref="imageInput"
      type="file"
      aria-label="image"
      :disabled="isPending"
      :accept="Array.from(validImageContentTypes).join(', ')"
      @change="handleImageSelect"
    />
    <UiButton class="w-full" :aria-disabled="!file || isPending" @click="handleUpload"
      >Upload</UiButton
    >
  </section>
</template>
