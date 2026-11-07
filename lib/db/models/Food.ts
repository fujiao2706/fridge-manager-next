import mongoose, { Schema, Model, Types } from "mongoose";

export interface IFood {
  userId: Types.ObjectId;
  name: string;
  quantity: number;
}

const foodSchema = new Schema<IFood>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 0 },
});

const Food: Model<IFood> =
  (mongoose.models.Food as Model<IFood>) ||
  mongoose.model<IFood>("Food", foodSchema);

export default Food;
