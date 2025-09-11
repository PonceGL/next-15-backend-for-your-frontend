import { NextResponse } from "next/server";
import { imageService } from "../image.services";
import { ZodError } from "zod";

interface Params {
  params: { id: string };
}

export async function GET(request: Request, { params }: Params) {

  try {
    const image = await imageService.getById(params.id);
    return NextResponse.json(image, { status: 200 });
  } catch (error) {
    const errorMessage = (error as Error).message;
    const status = errorMessage === 'Imagen no encontrada.' ? 404 : 400;
    return NextResponse.json({ message: errorMessage }, { status });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newImages = await imageService.createMany(body);
    return NextResponse.json(newImages, { status: 201 });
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