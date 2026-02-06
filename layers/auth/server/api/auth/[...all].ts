import { auth } from "@@/layers/auth/app/lib/auth/auth-config";

export default defineEventHandler((event) => auth.handler(toWebRequest(event)));
