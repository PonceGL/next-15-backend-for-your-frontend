import mongoose, { Document, Model, Types } from "mongoose";
import { IImage } from "../image/image.entity";
import "../image/image.entity";
import slugify from "slugify";

export interface IProperty extends Document {
  name: string;
  slug: string;
  price: number;
  description?: string;
  typeOfProperty: "casa" | "departamento" | "terreno" | "otro";
  images: Types.ObjectId[] | IImage[]; // Puede ser un arreglo de IDs o de documentos poblados
  mainImage: Types.ObjectId | IImage; // Puede ser un ID o un documento poblado
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new mongoose.Schema<IProperty>(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio."],
      trim: true,
      maxlength: [40, "El nombre no puede tener más de 40 caracteres."],
    },
    slug: {
      type: String,
      required: true,
      unique: true, // <--- MUY IMPORTANTE
      lowercase: true,
      index: true, // Ayuda a que las búsquedas por slug sean más rápidas
    },
    price: {
      type: Number,
      required: [true, "El precio es obligatorio."],
      min: [0, "El precio no puede ser negativo."],
    },
    description: {
      type: String,
      trim: true,
    },
    typeOfProperty: {
      type: String,
      required: [true, "El tipo de propiedad es obligatorio."],
      enum: {
        values: ["casa", "departamento", "terreno", "otro"],
        message: "{VALUE} no es un tipo de propiedad válida.",
      },
    },
    //  image: {
    //   type: Types.ObjectId, // Guardará un ID de MongoDB
    //   ref: 'Image', // Le dice a Mongoose que este ID se refiere a un modelo 'Image'
    //   required: true
    // }
    images: [
      {
        type: Types.ObjectId,
        ref: "Image", // Cada elemento del arreglo es una referencia a un documento Image
      },
    ],

    // 2. Un campo específico para la imagen principal
    mainImage: {
      type: Types.ObjectId,
      ref: "Image", // También es una referencia a un documento Image
      required: [true, "Se debe especificar una imagen principal."],
    },
  },
  {
    timestamps: true,
  }
);

// ... (definición del ProductSchema)

// Middleware que se ejecuta ANTES de guardar un documento
PropertySchema.pre<IProperty>("validate", function (next) {
  // 'this' se refiere al documento que está a punto de ser guardado

  // Solo genera el slug si el nombre ha cambiado (o es un nuevo producto)
  if (!this.isModified("name")) {
    return next(); // Si el nombre no cambió, no hagas nada y continúa
  }

  // Genera el slug a partir del nombre
  this.slug = slugify(this.name, {
    lower: true, // Asegura que todo sea en minúsculas
    strict: true, // Elimina cualquier caracter sobrante no permitido
    locale: "es", // Opcional: optimiza para reglas del español
  });
  //Nativo, sin librerías externas
  // this.slug = this.name
  //   // 1. Separa los caracteres base de los acentos (ej. 'á' se convierte en 'a' + ´)
  //   .normalize("NFD")
  //   // 2. Elimina los acentos y diacríticos usando un regex de su rango Unicode
  //   .replace(/[\u0300-\u036f]/g, "")
  //   // 3. Reemplaza la 'ñ' específicamente (normalize no la maneja como queremos)
  //   .replace(/ñ/g, "n")
  //   // 4. El resto de la lógica que ya teníamos
  //   .toLowerCase()
  //   .replace(/\s+/g, "-")
  //   .replace(/[^\w-]+/g, "");

  next(); // Continúa con el proceso de guardado
});

export const Property: Model<IProperty> =
  mongoose.models.Property ||
  mongoose.model<IProperty>("Property", PropertySchema);
