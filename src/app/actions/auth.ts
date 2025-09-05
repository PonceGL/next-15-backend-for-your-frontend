"use server";
import { FORM_FIELDS } from "@/lib/constants";
import { FormState } from "@/lib/definitions";
import { createSession, deleteSession } from "@/lib/session";
import { UserRol } from "@/types/auth";
import { redirect } from "next/navigation";

const EXAMPLE_EMAIL = "admin@ejemplo.com";
const EXAMPLE_PASSWORD = "password123";

export async function signup(state: FormState, formData: FormData) {
  const testId = "ijwfj049if0";
  const email = formData.get(FORM_FIELDS.EMAIL);
  const password = formData.get(FORM_FIELDS.PASSWORD);
  const rol: UserRol = "admin";
  if (email !== EXAMPLE_EMAIL || password !== EXAMPLE_PASSWORD) {
    const basicError = "Credenciales incorrectas";
    return {
      error: basicError,
    };
  }

  await createSession(testId, rol);
  // 5. Redirect user
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
