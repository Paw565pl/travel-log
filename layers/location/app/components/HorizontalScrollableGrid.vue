<script lang="ts" setup></script>

<template>
  <div
    class="flex shrink-0 snap-x snap-mandatory gap-2 overflow-x-auto pb-2 sm:gap-3 sm:pb-1"
    style="
      scrollbar-width: thin;
      scrollbar-color: rgba(128, 128, 128, 0.3) transparent;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
    "
  >
    <slot />
  </div>
</template>
