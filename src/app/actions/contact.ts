"use server";

import { CONTACT_FORM_FIELDS } from "@/lib/constants";
import { FormState } from "@/lib/definitions";
import { createContactFormDto } from "@/api/contact_form/dtos/contact_form.dto";
import axios from "axios";

export async function submitContactForm(state: FormState, formData: FormData) {
  try {
    // Extraer datos del formulario
    const name = formData.get(CONTACT_FORM_FIELDS.NAME) as string;
    const email = formData.get(CONTACT_FORM_FIELDS.EMAIL) as string;
    const message = formData.get(CONTACT_FORM_FIELDS.MESSAGE) as string;

    // Validar datos con Zod
    const validatedData = createContactFormDto.parse({
      name,
      email,
      message,
    });

    // Enviar datos a la API
    const response = await axios.post("http://localhost:3000/api/contact_form", validatedData);
    
    return {
      success: true,
      message: response.data.message || "Formulario enviado con éxito",
    };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Error al enviar formulario de contacto:", error);
    
    // Manejar errores de validación de Zod
    if (error.name === "ZodError") {
      const firstError = error.errors[0];
      return {
        error: firstError.message,
      };
    }
    
    // Manejar errores de la API
    if (error.response?.data?.message) {
      return {
        error: error.response.data.message,
      };
    }
    
    // Error genérico
    return {
      error: "Error al enviar el formulario. Por favor, inténtalo de nuevo.",
    };
  }
}
