declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      email: string | null;
      name?: string | null;
      image?: string | null;
      googleId: string | null;
      avatarUrl: string | null;
      telegramId: string | null;
      availablePractice: number;
      subscriptionPlan: "FREE" | "PLUS" | "PRO";
      birthDate: Date | null;
      createdAt: Date;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    username?: string;
    email?: string | null;
    googleId?: string | null;
    avatarUrl?: string | null;
    telegramId?: string | null;
    availablePractice?: number;
    subscriptionPlan?: "FREE" | "PLUS" | "PRO";
    birthDate?: string | null;
    createdAt?: string;
  }
}

export {};