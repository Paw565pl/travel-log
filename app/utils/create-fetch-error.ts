import type { FetchError } from "ofetch";

export const createFetchError = (error: FetchError, fatal: boolean = true) =>
  createError({
    status: error.status ?? 500,
    statusText: error.statusText,
    message: error.message,
    name: error.name,
    stack: error.stack,
    cause: error.cause,
    data: error.data,
    fatal,
  });
