import { NextResponse } from "next/server";
import { propertyService } from "../property.services";
import { ZodError } from "zod";
import { NotFoundException } from "@/lib/httpErrors";

interface Params {
  params: { id: string };
}

// OBTENER UN producto por ID
export async function GET(request: Request, { params }: Params) {
  try {
    const property = await propertyService.getById(params.id);

    return NextResponse.json(
      {
        success: true,
        message: "Producto obtenido exitosamente.",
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

// ACTUALIZAR un producto por ID
export async function PATCH(request: Request, { params }: Params) {
  try {
    const body = await request.json();
    const updatedProperty = await propertyService.update(params.id, body);
    return NextResponse.json(
      {
        success: true,
        message: "Propiedad actualizada exitosamente.",
        data: updatedProperty,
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
          message: "La propiedad no es válida",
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

// ELIMINAR un producto por ID
export async function DELETE(request: Request, { params }: Params) {
  try {
    const deletedProduct = await propertyService.delete(params.id);
    return NextResponse.json(
      {
        success: true,
        message: "Propiedad eliminada exitosamente.",
        data: deletedProduct,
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
          message: "Datos no válidos",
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
