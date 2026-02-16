<script lang="ts" setup>
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const props = defineProps<{
  tooltipContent: string;
}>();
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child>
        <!-- neccessary for hydration error to go away -->
        <!-- "tabler:map-pin-filled" -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          aria-hidden="true"
          role="img"
          viewBox="0 0 24 24"
          class="size-6 text-primary"
          data-slot="tooltip-trigger"
          data-state="closed"
          data-grace-area-trigger=""
        >
          <path
            fill="currentColor"
            d="M18.364 4.636a9 9 0 0 1 .203 12.519l-.203.21l-4.243 4.242a3 3 0 0 1-4.097.135l-.144-.135l-4.244-4.243A9 9 0 0 1 18.364 4.636M12 8a3 3 0 1 0 0 6a3 3 0 0 0 0-6"
          />
        </svg>
      </TooltipTrigger>
      <TooltipContent>
        {{ props.tooltipContent }}
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
