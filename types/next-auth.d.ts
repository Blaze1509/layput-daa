import NextAuth, { DefaultSession } from "next-auth";
import mongoose from "mongoose";


declare global {
  var mongoose: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

declare module "next-auth" {
  interface Session {
    accessToken?: string
    user: {
      id: string;
    } & DefaultSession["user"];
    accessToken?: string
  }
}
 interface User {
    id: string
  }

  interface JWT {
    accessToken?: string
    id?: string
  }

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
  }
}
