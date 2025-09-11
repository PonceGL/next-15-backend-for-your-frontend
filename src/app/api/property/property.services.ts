import { dbConnect } from "@/lib/mongodb";
import { IProperty, Property } from "./property.entity";
import {
  createPropertyDto,
  CreatePropertyDto,
  updatePropertyDto,
  UpdatePropertyDto,
} from "./dtos/property.dto";

class PropertyService {
  public async getAll(): Promise<IProperty[]> {
    try {
      await dbConnect();
      const properties = await Property.find({})
        .populate("images")
        .populate("mainImage");

      if (!properties) {
        throw new Error("No se encontraron propiedades.");
      }
      return properties;
    } catch (error) {
      throw new Error(
        "Error al obtener todas las propiedades: " + (error as Error).message
      );
    }
  }

  async getById(id: string): Promise<IProperty> {
    try {
      await dbConnect();
      const property = await Property.findById(id)
        .populate("images")
        .populate("mainImage");
      if (!property) {
        throw new Error("Propiedad no encontrado.");
      }
      return property;
    } catch (error) {
      throw new Error(
        "Error al obtener la propiedad por ID: " + (error as Error).message
      );
    }
  }

  public async getBySlug(slug: string): Promise<IProperty | null> {
    try {
      await dbConnect();
      const property = await Property.findOne({ slug: slug }) // Búsqueda por el campo 'slug'
        .populate("images")
        .populate("mainImage")
        .exec();
      return property;
    } catch (error) {
      throw new Error(
        "Error al obtener la propiedad por slug: " + (error as Error).message
      );
    }
  }

  /**
   * Crea un nuevo producto validando los datos con el DTO.
   */
  public async create(propertyData: CreatePropertyDto): Promise<IProperty> {
    try {
      // 2. Validamos los datos de entrada con Zod.
      // Si la validación falla, Zod arrojará un error que será capturado por el controller.
      createPropertyDto.parse(propertyData);
      await dbConnect();
      const newProperty = await Property.create(propertyData);
      return newProperty;
    } catch (error) {
      throw new Error(
        "Error al crear la propiedad: " + (error as Error).message
      );
    }
  }

  async update(id: string, data: UpdatePropertyDto) {
    updatePropertyDto.parse(data);
    const property = await this.getById(id);
    try {
      await dbConnect();
      await property.updateOne(data, { new: true, runValidators: true });
      return { ...property, ...data };
    } catch (error) {
      throw new Error(
        "Error al actualizar la propiedad: " + (error as Error).message
      );
    }
  }

  async delete(id: string) {
    const property = await this.getById(id);
    try {
      await dbConnect();
      await property.deleteOne();
      return { message: "Propiedad eliminada correctamente." };
    } catch (error) {
      throw new Error(
        "Error al eliminar la propiedad: " + (error as Error).message
      );
    }
  }
}

export const propertyService = new PropertyService();

// ¿dbConnect() en cada método o en el constructor?
// Esta es una pregunta fundamental y tu instinto, viniendo de un background de servidores tradicionales (como Express o NestJS con singletons), es muy lógico.

// Sin embargo, en el contexto serverless de Next.js, inicializar la conexión en el constructor sería incorrecto y problemático. La forma correcta y eficiente es, de hecho, llamar a await dbConnect() al inicio de cada método que interactúa con la base de datos.

// ¿Por qué? La diferencia clave: Servidor Persistente vs. Función Serverless
// En un servidor tradicional (NestJS, Express): El servidor se inicia una vez y se mantiene corriendo. Una clase como ProductService se puede instanciar una sola vez (como un singleton) cuando arranca la aplicación. En ese escenario, poner la conexión en el constructor es perfecto, porque el constructor se ejecuta una sola vez.

// En un entorno Serverless (Next.js en Vercel): No hay un servidor corriendo constantemente. Cada petición a una API Route (/api/products) puede ejecutar una función serverless nueva y aislada. La plataforma puede "congelar" tu función después de que responde y "descongelarla" para la siguiente petición, o incluso iniciar una instancia completamente nueva si la anterior ya terminó (un "arranque en frío" o cold start).

// Debido a esto, hay dos problemas con el enfoque del constructor:

// No hay una instancia persistente: No puedes garantizar que la instancia de ProductService y su conexión sobrevivan entre dos peticiones separadas.

// Los constructores no pueden ser async: En JavaScript/TypeScript, un constructor no puede ser async, por lo que no puedes usar await dentro de él para esperar a que la base de datos se conecte.

// La función dbConnect está diseñada para ser idempotente y eficiente:

// La primera vez que se llama en una función "fría", establece la conexión y la guarda en una variable global en caché. Este proceso puede tardar unos milisegundos.

// Todas las veces subsecuentes que se llama (en otros métodos dentro de la misma ejecución de la función serverless), la función revisa la caché, ve que la conexión ya existe, y la devuelve instantáneamente sin hacer nada más.

// Por lo tanto, llamar a await dbConnect() en cada método es la forma correcta y segura de garantizar que tienes una conexión a la base de datos activa justo en el momento en que la necesitas, sin el sobrecoste de reconectar cada vez. Es el patrón de diseño ideal para bases de datos en un entorno serverless.
