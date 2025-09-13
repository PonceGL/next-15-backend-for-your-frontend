import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { contactService } from "./contact_form.services";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await contactService.sendFormData(body);
    return NextResponse.json(
      {
        success: true,
        message: response || "Formulario enviado con éxito.",
        data: null,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: 'Datos de entrada inválidos para la imagen', errors: error?.issues },
        { status: 400 }
      );
    }
    return NextResponse.json({ message: (error as Error).message }, { status: 500 });
  }
}