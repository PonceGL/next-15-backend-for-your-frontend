import axios from "axios";
import {
  createContactFormDto,
  CreateContactFormDto,
} from "./dtos/contact_form.dto";
import { InternalServerErrorException } from "@/lib/httpErrors";

class ContactFormService {
  public async sendFormData(data: CreateContactFormDto) {
    createContactFormDto.parse(data);
    const webhookUrl = process.env.NEXT_PUBLIC_WEBHOOK_URL;
    if (!webhookUrl) {
      throw new Error("La URL del webhook no está configurada.");
   }

    try {
      const response = await axios.post(webhookUrl, data);
      return response.data.message;
    } catch (error) {
      console.error('Error al enviar datos del formulario de contacto:', error);
      throw new InternalServerErrorException("Error al enviar datos del formulario de contacto.");
    }
  }
}

export const contactService = new ContactFormService();
