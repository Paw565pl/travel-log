import { accounts } from "@@/layers/auth/app/lib/db/schema/accounts";
import { sessions } from "@@/layers/auth/app/lib/db/schema/sessions";
import { users } from "@@/layers/auth/app/lib/db/schema/users";
import { defineRelations } from "drizzle-orm";

export const authRelations = defineRelations({ users, sessions, accounts }, (r) => ({
  users: {
    sessions: r.many.sessions(),
    accounts: r.many.accounts(),
  },

  sessions: {
    users: r.one.users({
      from: r.sessions.userId,
      to: r.users.id,
    }),
  },

  accounts: {
    users: r.one.users({
      from: r.accounts.userId,
      to: r.users.id,
    }),
  },
}));
