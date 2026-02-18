import type { FetchError } from "ofetch";
import * as z from "zod";

const searchQuerySchema = z.object({
  q: z.string().trim().min(1).max(250),
});

interface SearchResult {
  readonly place_id: number;
  readonly licence: string;
  readonly osm_type: string;
  readonly osm_id: number;
  readonly lat: string;
  readonly lon: string;
  readonly category: string;
  readonly type: string;
  readonly place_rank: number;
  readonly importance: number;
  readonly addresstype: string;
  readonly name: string;
  readonly display_name: string;
  readonly boundingbox: string[];
}

export default defineAuthenticatedEventHandler(
  defineCachedEventHandler(
    async (event) => {
      const { q } = await getValidatedQuery(event, (body) => searchQuerySchema.parse(body));

      try {
        const searchResults = await $fetch<SearchResult[]>(
          "https://nominatim.openstreetmap.org/search",
          {
            query: {
              format: "jsonv2",
              q: q,
            },
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36",
            },
            timeout: 5000,
          },
        );

        return searchResults;
      } catch (e) {
        const error = e as FetchError;

        if (error.status === 429) {
          throw createError({
            statusCode: 429,
            message: "Too many requests to search api.",
          });
        } else {
          throw createError({
            statusCode: 504,
            message: "Unable to connect to search api.",
          });
        }
      }
    },
    {
      maxAge: 60 * 60 * 24,
      name: "search-results",
      getKey: async (event) => {
        const { q } = await getValidatedQuery(event, (body) => searchQuerySchema.parse(body));

        return q;
      },
    },
  ),
);
