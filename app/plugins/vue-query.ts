import type { DehydratedState, VueQueryPluginOptions } from "@tanstack/vue-query";
import type { FetchError } from "ofetch";

import { QueryClient, VueQueryPlugin, dehydrate, hydrate } from "@tanstack/vue-query";

const MAX_RETRY_COUNT = 3;
const nonRetryableErrorCodes = new Set([400, 401, 403, 404]);

export default defineNuxtPlugin((nuxt) => {
  const vueQueryState = useState<DehydratedState | null>("vue-query");

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: (failureCount, error) => {
          if (failureCount > MAX_RETRY_COUNT) return false;

          if (
            error.name === "FetchError" &&
            nonRetryableErrorCodes.has((error as FetchError).status ?? 0)
          ) {
            return false;
          }

          return true;
        },
      },
    },
  });
  const options: VueQueryPluginOptions = {
    queryClient,
  };

  nuxt.vueApp.use(VueQueryPlugin, options);

  if (import.meta.server) {
    nuxt.hooks.hook("app:rendered", () => {
      vueQueryState.value = dehydrate(queryClient);
    });
  }

  if (import.meta.client) {
    hydrate(queryClient, vueQueryState.value);
  }
});
