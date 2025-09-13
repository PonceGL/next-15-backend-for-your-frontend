import z from "zod";

export const createContactFormDto = z.object({
    name: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
    email: z.string().email({ message: "El correo electrónico no es válido." }),
    message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
}).strict();

export type CreateContactFormDto = z.infer<typeof createContactFormDto>;

export const updateContactFormDto = createContactFormDto.partial();

export type UpdateContactFormDto = z.infer<typeof updateContactFormDto>;