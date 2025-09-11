import { NextResponse } from "next/server";
import { propertyService } from "./property.services";
import { ZodError } from "zod";

export async function GET(request: Request) {
  try {
    const allProperties = await propertyService.getAll();
    return NextResponse.json(
      {
        success: true,
        message: "Houses successfully obtained",
        data: allProperties,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof Error && error.message.includes("HTTP error!")) {
      const statusMatch = error.message.match(/status: (\d+)/);
      const status = statusMatch ? parseInt(statusMatch[1]) : 500;

      return NextResponse.json(
        { success: false, message: error.message, data: null },
        { status: status }
      );
    }

    return NextResponse.json(
      { success: false, message: "Internal Server Error", data: null },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct = await propertyService.create(body);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    // Si el error es una instancia de ZodError, significa que la validación falló.
    if (error instanceof ZodError) {
      // Devolvemos una respuesta 400 (Bad Request) con los detalles del error.
      return NextResponse.json(
        {
          success: false,
          message: "Datos de entrada inválidos",
          errors: error?.issues,
          data: null,
        },
        { status: 400 }
      );
    }
    // Para otros tipos de errores, devolvemos un 500 (Internal Server Error).
    return NextResponse.json(
      { success: false, message: (error as Error).message, data: null },
      { status: 500 }
    );
  }
}