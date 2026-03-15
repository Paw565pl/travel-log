import type { EventHandler, EventHandlerRequest, H3Event, H3EventContext } from "h3";

import { auth } from "@@/layers/auth/app/lib/auth/auth-config";

type AuthenticatedEvent<Request extends EventHandlerRequest> = H3Event<Request> & {
  context: H3EventContext & {
    session: typeof auth.$Infer.Session;
  };
};

export const defineAuthenticatedEventHandler = <Request extends EventHandlerRequest, Response>(
  handler: (event: AuthenticatedEvent<Request>) => Response,
): EventHandler<Request, Promise<Response>> =>
  defineEventHandler(async (event) => {
    const session = await auth.api.getSession({
      headers: event.headers,
    });
    if (!session) throw createError({ status: 401 });

    const authenticatedEvent = event as AuthenticatedEvent<Request>;
    authenticatedEvent.context.session = session;

    return handler(authenticatedEvent);
  });
