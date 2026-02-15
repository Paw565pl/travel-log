import { auth } from "@@/layers/auth/app/lib/auth/auth-config";
import { locationRepository } from "@@/layers/location/app/repositories/location-repository";
import { locationSchema } from "@@/layers/location/app/schemas/location-schema";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({
    headers: event.headers,
  });
  if (!session) return createError({ status: 401 });

  const validationResult = await readValidatedBody(event, (body) => locationSchema.safeParse(body));
  if (!validationResult.success) {
    return createError({
      status: 400,
      message: "Validation failed.",
      data: validationResult.error.issues,
    });
  }

  const result = await locationRepository.create(session.user.id, validationResult.data);

  return result.match(
    (location) => {
      setResponseStatus(event, 201);
      return location;
    },
    (error) => {
      switch (error.code) {
        case "NAME_ALREADY_EXISTS":
          return createError({
            status: 409,
            message: "Location with given name already exists.",
          });

        case "NAME_ALREADY_EXISTS_FOR_USER":
          return createError({
            status: 409,
            message: "You have already added location with given name.",
          });

        case "UNKNOWN_ERROR":
          break;

        default:
          error satisfies never;
      }

      return createError({
        status: 500,
      });
    },
  );
});
