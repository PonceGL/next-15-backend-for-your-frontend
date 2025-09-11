import { z } from "zod";

// Schema para la creación de un producto
export const createPropertyDto = z.object({
  name: z
    .string("El nombre es requerido.")
    .min(3, { message: "El nombre debe tener al menos 3 caracteres." }),

  price: z
    .number({
      error: "El precio es requerido.",
    })
    .positive({ message: "El precio debe ser un número positivo." }),

  description: z
    .string()
    .min(50, { message: "La descripción debe tener al menos 50 caracteres." }),

  typeOfProperty: z.enum(["casa", "departamento", "terreno", "otro"], {
    error:
      "El tipo de propiedad es requerido. Debe ser 'casa', 'departamento', 'terreno', o 'otro'.",
  }),

  // Esperamos un arreglo de IDs de imagen (que son strings)
  images: z.string().array().nonempty({
    message: "Se requiere al menos una imagen.",
  }),

  // Esperamos un solo ID de imagen (que es un string)
  mainImage: z.string({
    error: "La imagen principal es requerida.",
  }),
}).strict(); // .strict() asegura que no haya campos adicionales

// Inferimos el tipo de TypeScript a partir del schema de Zod
export type CreatePropertyDto = z.infer<typeof createPropertyDto>;

// ---

// Schema para la actualización de un producto
// Usamos .partial() para hacer todos los campos opcionales
export const updatePropertyDto = createPropertyDto.partial();

// Inferimos el tipo para la actualización
export type UpdatePropertyDto = z.infer<typeof updatePropertyDto>;
