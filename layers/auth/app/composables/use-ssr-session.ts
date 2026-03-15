import type { UseFetchOptions } from "@vueuse/core";

import { authClient } from "@@/layers/auth/app/lib/auth/auth-client";

/**
 * A workaround for https://github.com/better-auth/better-auth/issues/5358
 * This fixes the SSR hydration issue with BetterAuth and Nuxt
 */
export const useSsrSession = async () => {
  const relativeFetch = (url: string, opts?: UseFetchOptions) => {
    try {
      if (url.startsWith("http")) url = new URL(url).pathname;
    } catch {
      /* empty */
    }

    return useFetch(url, opts);
  };

  const { data, isPending, error } = await authClient.useSession(relativeFetch);

  return {
    data,
    isPending,
    error,
  };
};
