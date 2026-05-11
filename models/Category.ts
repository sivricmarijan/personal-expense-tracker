import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICategory extends Document {
  userId: mongoose.Types.ObjectId | null;
  name: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    userId:    { type: Schema.Types.ObjectId, ref: 'User', default: null },
    name:      { type: String, required: true, trim: true },
    isDefault: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

// Unique name per user; also prevents duplicate system-default names (userId: null counts as one value)
CategorySchema.index({ userId: 1, name: 1 }, { unique: true });
CategorySchema.index({ isDefault: 1 });

const Category: Model<ICategory> =
  (mongoose.models.Category as Model<ICategory>) ??
  mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
