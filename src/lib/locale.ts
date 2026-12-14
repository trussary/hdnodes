export type Locale = "vi" | "en";

export function resolveLocaleFromHost(host: string | null | undefined): Locale {
  if (!host) return "vi";
  const hostname = host.split(",")[0].trim().split(":")[0].toLowerCase();
  if (hostname === "hdnodes.com" || hostname.endsWith(".hdnodes.com")) {
    return "en";
  }
  if (hostname === "hdnodes.vn" || hostname.endsWith(".hdnodes.vn")) {
    return "vi";
  }
  return "vi";
}
