export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/admin", "/admin/projects", "/admin/settings", "/admin/page"],
};
