import { FormState } from "@/lib/definitions";

const EXAMPLE_EMAIL = "admin@ejemplo.com";
const EXAMPLE_PASSWORD = "password123";

export const FORM_FIELDS = {
  EMAIL: "email",
  PASSWORD: "password",
};

export async function signup(state: FormState, formData: FormData) {
  const email = formData.get(FORM_FIELDS.EMAIL);
  const password = formData.get(FORM_FIELDS.PASSWORD);

  // Validar credenciales
  if (email !== EXAMPLE_EMAIL || password !== EXAMPLE_PASSWORD) {
    const basicError = "Credenciales incorrectas";
    return {
      error: basicError,
    };
  }
}
