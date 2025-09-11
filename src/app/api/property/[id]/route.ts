import { NextResponse } from 'next/server';
import { propertyService } from '../property.services';

interface Params {
  params: { id: string };
}

// OBTENER UN producto por ID
export async function GET(request: Request, { params }: Params) {

  try {
    const product = await propertyService.getById(params.id);
    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    const errorMessage = (error as Error).message;
    const status = errorMessage === 'Producto no encontrado.' ? 404 : 400;
    return NextResponse.json({ message: errorMessage }, { status });
  }
}

// ACTUALIZAR un producto por ID
export async function PUT(request: Request, { params }: Params) {
  try {
    const body = await request.json();
    const updatedProduct = await propertyService.update(params.id, body);
    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error) {
    const errorMessage = (error as Error).message;
    const status = errorMessage === 'Producto no encontrado.' ? 404 : 400;
    return NextResponse.json({ message: errorMessage }, { status });
  }
}

// ELIMINAR un producto por ID
export async function DELETE(request: Request, { params }: Params) {
  try {
    const deletedProduct = await propertyService.delete(params.id);
    return NextResponse.json({
      message: 'Producto eliminado exitosamente.',
      data: deletedProduct,
    }, { status: 200 });
  } catch (error) {
    const errorMessage = (error as Error).message;
    const status = errorMessage === 'Producto no encontrado.' ? 404 : 400;
    return NextResponse.json({ message: errorMessage }, { status });
  }
}