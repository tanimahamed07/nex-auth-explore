import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const userList = [
  { name: "hablu", password: "1234" },
  { name: "bablu", password: "1234" },
  { name: "dablu", password: "1234" },
];

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "User Name" },
        password: { label: "Password", type: "password" },
        secretCode: { label: "Secret Code", type: "number", placeholder: "enter code" },
      },

      async authorize(credentials, req) {
        const { username, password, secretCode } = credentials;

        const user = userList.find((u) => u.name == username);
        if (!user) return null;

        const isPassword = user.password == password;

        if (isPassword) {
          return {
            id: username,
            name: user.name,
          };
        }

        return null;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
