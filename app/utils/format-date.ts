export const formatDate = (date: string) => {
  const intl = new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  return intl.format(new Date(date));
};
