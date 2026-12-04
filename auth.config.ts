import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      const pathname = nextUrl.pathname;

      const isDashboard =
        pathname.startsWith("/dashboard");

      const isCreateProject =
        pathname === "/projects/create";

      const isEditProject =
        /^\/projects\/\d+\/edit$/.test(pathname);

      const isProtected =
        isDashboard || isCreateProject || isEditProject;

      if (isProtected) {
        return isLoggedIn;
      }

      if (isLoggedIn && pathname === "/login") {
        return Response.redirect(
          new URL("/dashboard", nextUrl)
        );
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;