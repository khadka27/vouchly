import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import ResendProvider from "next-auth/providers/resend";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { Resend } from "resend";
import { render } from "@react-email/components";
import { db } from "@/lib/db";
import { ensureUserWorkspace } from "@/lib/workspace";
import { MagicLinkEmail } from "@/emails/magic-link-email";

const resendClient = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const providers = [
  ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
    ? [
        Google({
          clientId: process.env.AUTH_GOOGLE_ID,
          clientSecret: process.env.AUTH_GOOGLE_SECRET,
        }),
      ]
    : []),
  ResendProvider({
    from: process.env.RESEND_FROM_EMAIL || "Vouchly <hello@vouchly.app>",
    async sendVerificationRequest({ identifier: to, url, provider }) {
      if (!resendClient) {
        if (process.env.NODE_ENV !== "production") {
          console.info(`[Vouchly Dev Magic Link] To: ${to} | URL: ${url}`);
          return;
        }
        throw new Error("RESEND_API_KEY is not configured.");
      }

      const html = await render(<MagicLinkEmail url={url} />);
      const { error } = await resendClient.emails.send({
        from: provider.from || "Vouchly <hello@vouchly.app>",
        to,
        subject: "Sign in to Vouchly",
        html,
        text: `Sign in to Vouchly using this link: ${url}`,
      });

      if (error) {
        throw new Error(`Failed to send magic link email: ${error.message}`);
      }
    },
  }),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    verifyRequest: "/verify-request",
    error: "/login",
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.sub = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      if (user.id) {
        await ensureUserWorkspace({
          id: user.id,
          email: user.email,
          name: user.name,
        });
      }
    },
  },
});
