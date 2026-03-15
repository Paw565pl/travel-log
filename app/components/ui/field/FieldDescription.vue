<script setup lang="ts">
import type { AsTag } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { cn } from "@/utils/cn";

const props = defineProps<{
  as?: AsTag;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <component
    :is="props.as || 'p'"
    data-slot="field-description"
    :class="
      cn(
        'text-sm leading-normal font-normal text-muted-foreground group-has-data-[orientation=horizontal]/field:text-balance',
        'last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5',
        '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
        props.class,
      )
    "
  >
    <slot />
  </component>
</template>
