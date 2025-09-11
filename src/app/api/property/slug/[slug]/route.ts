import { NextResponse } from "next/server";
import { propertyService } from "../../property.services";
import { ZodError } from "zod";

interface Params {
  params: { slug: string };
}

export async function GET(request: Request, { params }: Params) {
  try {
    const property = await propertyService.getBySlug(params.slug);

    if (!property) {
      return NextResponse.json(
        { success: false, message: "Propiedad no encontrada", data: null },
        { status: 404 }
      );
    }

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

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const updatedProduct = await propertyService.update(params.id, body);
    return NextResponse.json(
      {
        success: true,
        message: "Producto actualizado exitosamente.",
        data: updatedProduct,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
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
