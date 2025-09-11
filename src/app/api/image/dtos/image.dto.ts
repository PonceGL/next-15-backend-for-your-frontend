import { z } from "zod";

// Schema para crear una nueva imagen.
// Estos son los datos que esperamos recibir en el body de la petición POST.
export const createImageDto = z.object({
  url: z
    .string("La URL de la imagen es requerida.")
    .url({ message: "La URL no es válida." }),
  public_id: z
    .string("El ID público de la imagen es requerido."),
  alt: z
    .string("El texto alternativo es requerido.")
    .min(5, {
      message: "El texto alternativo debe tener al menos 5 caracteres.",
    }),

  width: z.number().positive(),

  height: z.number().positive(),
});

// Inferimos el tipo de TypeScript desde el schema de Zod.
export type CreateImageDto = z.infer<typeof createImageDto>;

// ---

// Schema para actualizar una imagen.
// Hacemos todos los campos opcionales con .partial().
export const updateImageDto = createImageDto.partial();

// Inferimos el tipo para la actualización.
export type UpdateImageDto = z.infer<typeof updateImageDto>;
