import mongoose, { Document, Model } from "mongoose";

export interface IImage extends Document {
  url: string;
  public_id: string;
  alt: string;
  width?: number;
  height?: number;
}


const ImageSchema = new mongoose.Schema<IImage>({
  url: {
    type: String,
    required: true,
  },
  public_id: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    required: true,
  },
  width: {
    type: Number,
    required: true,
  },
  height: {
    type: Number,
    required: true,
  },
});

export const Image: Model<IImage> = mongoose.models.Image || mongoose.model<IImage>('Image', ImageSchema);
