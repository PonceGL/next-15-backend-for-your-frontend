import { NextResponse } from 'next/server';
import { propertyService } from '../property.services';
import { ZodError } from "zod";

interface Params {
  params: { id: string };
}

// OBTENER UN producto por ID
export async function GET(request: Request, { params }: Params) {
  try {
    const product = await propertyService.getById(params.id);
    return NextResponse.json(
      {
        success: true,
        message: "Producto obtenido exitosamente.",
        data: product,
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

// ACTUALIZAR un producto por ID
export async function PUT(request: Request, { params }: Params) {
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

// ELIMINAR un producto por ID
export async function DELETE(request: Request, { params }: Params) {
  try {
    const deletedProduct = await propertyService.delete(params.id);
    return NextResponse.json(
      {
        success: true,
        message: "Producto eliminado exitosamente.",
        data: deletedProduct,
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