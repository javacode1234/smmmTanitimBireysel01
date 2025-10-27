import { withAuth } from "next-auth/middleware"

export default withAuth({
  pages: { signIn: "/login" },
}, {
  callbacks: {
    authorized: ({ token, req }) => {
      const path = req.nextUrl.pathname
      if (path.startsWith("/admin")) return token?.role === "ADMIN"
      if (path.startsWith("/mukellef")) return token != null
      return true
    },
  },
})

export const config = { matcher: ["/admin/:path*", "/mukellef/:path*"] }