import { NextResponse } from "next/server";
import { imageService } from "./image.services";
import { ZodError } from "zod";

export async function GET(request: Request) {
  const images = await imageService.getAll();
  return NextResponse.json(
      {
        success: true,
        message: "Images successfully obtained",
        data: images,
      },
      { status: 200 }
    );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newImage = await imageService.create(body);
    return NextResponse.json(newImage, { status: 201 });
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