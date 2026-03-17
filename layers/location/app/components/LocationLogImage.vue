<script lang="ts" setup>
const file = ref<File | null>(null);
const previewUrl = ref<string | null>(null);

const handleImageSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const selectedFile = target.files?.item(0);

  if (selectedFile) {
    file.value = selectedFile;
    previewUrl.value = URL.createObjectURL(selectedFile);
  }
};
</script>

<template>
  <h2 class="mb-2 text-2xl">Manage Images</h2>

  <section class="max-w-64 space-y-2">
    <div class="flex h-30 w-full items-center justify-center bg-secondary p-1">
      <NuxtImg
        v-if="previewUrl"
        :src="previewUrl"
        alt="upload preview"
        class="h-full object-cover"
      />
      <p v-else class="text-center text-primary">Select an image</p>
    </div>

    <UiInput
      id="picture"
      type="file"
      aria-label="image"
      accept="image/png, image/jpeg, image/jpg, image/webp, image/avif"
      @change="handleImageSelect"
    />
    <UiButton class="w-full" :aria-disabled="!file">Upload</UiButton>
  </section>
</template>
