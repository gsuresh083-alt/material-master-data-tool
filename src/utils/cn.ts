export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export const formatNumber = (value: number) => value.toLocaleString("en-US");

export const titleCase = (value: string) =>
  value
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const uid = (prefix = "id") =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
