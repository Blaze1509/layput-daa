import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import dbConnect from "@/lib/mongodb";
import User from "@/models/user";
import { signInSchema } from "@/lib/validations";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          const validatedData = signInSchema.parse(credentials);
          await dbConnect();
          
          const user = await User.findOne({ email: validatedData.email.toLowerCase() });
          
          if (!user) return null;
          
          const isPasswordValid = await user.comparePassword(validatedData.password);
          if (!isPasswordValid) return null;
          
          user.lastLogin = new Date();
          await user.save();
          
          return {
            id: user._id.toString(),
            name: user.username,
            email: user.email,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      }
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
    }),
  ],
  
  session: {
    strategy: "jwt",
  },
  
  pages: {
    signIn: "/signin",
  },
  
  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("🔵 SignIn callback triggered", { 
        provider: account?.provider, 
        email: user.email 
      });
      
      if (account?.provider === "google" || account?.provider === "github") {
        try {
          await dbConnect();
          console.log("✅ Database connected");
          
          let existingUser = await User.findOne({ email: user.email });
          
          if (!existingUser) {
            console.log("🆕 Creating new OAuth user...");
            
            let baseUsername = user.name
              ?.replace(/[^a-zA-Z0-9]/g, '')
              .toLowerCase()
              .substring(0, 15) || 
              user.email?.split('@')[0] || 
              'user';
            
            let username = baseUsername;
            let counter = 1;
            while (await User.findOne({ username })) {
              username = `${baseUsername}${counter}`;
              counter++;
            }
            
            existingUser = new User({
              username,
              email: user.email,
              password: 'oauth-user',
              isOAuthUser: true,
              oauthProvider: account.provider,
              lastLogin: new Date(),
              createdAt: new Date()
            });
            
            await existingUser.save();
            console.log("🎉 NEW OAUTH USER CREATED:", {
              id: existingUser._id.toString(),
              username: existingUser.username,
              email: existingUser.email,
              provider: account.provider
            });
            
          } else {
            console.log("🔄 Updating existing user...");
            existingUser.lastLogin = new Date();
            
            if (!existingUser.isOAuthUser) {
              existingUser.isOAuthUser = true;
              existingUser.oauthProvider = account.provider;
            }
            
            await existingUser.save();
          }
          
          return true;
        } catch (error: any) {
          console.error("❌ OAUTH SIGNIN ERROR:", {
            message: error.message,
            stack: error.stack
          });
          return false;
        }
      }
      
      return true;
    },
    
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
      }
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.accessToken = token.accessToken as string;
        
        try {
          await dbConnect();
          const dbUser = await User.findOne({ email: session.user.email });
          if (dbUser) {
            session.user.name = dbUser.username;
          }
        } catch (error: any) {
          console.error("Error fetching user from database:", error.message);
        }
      }
      return session;
    },
  },
  
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
};
