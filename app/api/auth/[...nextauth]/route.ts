import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        // Find user in DB
        // Validate password
        return { id: "1", email: credentials?.email };
      }
    })
  ],
  session: { strategy: "jwt" }
});

export { handler as GET, handler as POST };