import { NextResponse } from "next/server";
import { propertyService } from "../../property.services";
import { ZodError } from "zod";
import { NotFoundException } from "@/lib/httpErrors";

interface Params {
  params: { slug: string };
}

export async function GET(request: Request, { params }: Params) {
  try {
    const property = await propertyService.getBySlug(params.slug);

    return NextResponse.json(
      {
        success: true,
        message: "Propiedad obtenida exitosamente",
        data: property,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);

    if (error instanceof NotFoundException) {
      return NextResponse.json(
        { success: false, message: error.message, data: null },
        { status: error.statusCode }
      );
    }

    if (error instanceof ZodError) {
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
    return NextResponse.json(
      { success: false, message: (error as Error).message, data: null },
      { status: 500 }
    );
  }
}
