import { dbConnect } from "@/lib/mongodb";
import { IImage, Image } from "./image.entity";
import {
  createImageDto,
  CreateImageDto,
  updateImageDto,
  UpdateImageDto,
} from "./dtos/image.dto";

class ImageService {
  public async getAll(): Promise<IImage[]> {
    await dbConnect();
    const images = await Image.find({});
    return images;
  }

   public async getById(id: string): Promise<IImage> {
    await dbConnect();
    const image = await Image.findById(id);
    if (!image) {
      throw new Error("Imagen no encontrada.");
    }
    return image;
  }
  /**
   * Crea un nuevo documento de imagen.
   */
  public async create(imageData: CreateImageDto): Promise<IImage> {
    // Validamos los datos de entrada con nuestro DTO.
    createImageDto.parse(imageData);

    await dbConnect();
    const newImage = await Image.create(imageData);
    return newImage;
  }

  public async createMany(imageData: CreateImageDto[]): Promise<IImage[]> {
    // Validamos los datos de entrada con nuestro DTO.
    imageData.forEach((data) => createImageDto.parse(data));

    await dbConnect();
    const newImages = await Image.insertMany(imageData);
    return newImages;
  }

  /**
   * Actualiza un documento de imagen por su ID.
   */
  public async update(
    id: string,
    imageData: UpdateImageDto
  ): Promise<IImage | null> {
    // Validamos los datos de entrada (todos opcionales).
    updateImageDto.parse(imageData);

    await dbConnect();
    const updatedImage = await Image.findByIdAndUpdate(id, imageData, {
      new: true,
    }).exec();
    return updatedImage;
  }

  /**
   * Elimina un documento de imagen por su ID.
   */
  public async delete(id: string): Promise<IImage | null> {
    await dbConnect();
    const deletedImage = await Image.findByIdAndDelete(id).exec();
    return deletedImage;
  }
}

export const imageService = new ImageService();
