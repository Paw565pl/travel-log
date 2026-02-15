import { auth } from "@@/layers/auth/app/lib/auth/auth-config";
import type { H3Event, H3EventContext } from "h3";

type AuthenticatedEvent<Request extends EventHandlerRequest = EventHandlerRequest> =
  H3Event<Request> & {
    context: H3EventContext & {
      session: typeof auth.$Infer.Session;
    };
  };

export const defineAuthenticatedEventHandler = (
  handler: (event: AuthenticatedEvent<Request>) => unknown,
) =>
  defineEventHandler(async (event) => {
    const session = await auth.api.getSession({
      headers: event.headers,
    });
    if (!session) return createError({ status: 401 });

    const authenticatedEvent = event as AuthenticatedEvent;
    authenticatedEvent.context.session = session;

    return handler(authenticatedEvent);
  });
