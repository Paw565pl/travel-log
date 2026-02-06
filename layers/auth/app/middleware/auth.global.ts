export default defineNuxtRouteMiddleware(async (to) => {
  const { data: session } = await useSsrSession();

  if (!session.value && to.path.startsWith("/dashboard")) return navigateTo("/");
});
