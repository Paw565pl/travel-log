<script lang="ts" setup>
import { SidebarSeparator } from "@/components/ui/sidebar";
import { cn } from "@/utils/cn";

const props = defineProps<{ class?: string }>();
</script>

<template>
  <div :class="cn('px-2', props.class)">
    <SidebarSeparator class="mx-0" />
  </div>
</template>
