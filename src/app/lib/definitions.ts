import { UserRol } from "@/types/auth";

export type SessionPayload = {
  userId: string;
  expiresAt: Date;
  rol: UserRol;
};

export type FormState =
  | {
      error?: string;
      success?: boolean;
      message?: string;
    }
  | undefined;
