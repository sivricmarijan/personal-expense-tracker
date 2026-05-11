import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICategoryBreakdown {
  categoryId: mongoose.Types.ObjectId;
  name: string;
  amount: number;
  count: number;
}

export interface IMonthlySummary extends Document {
  userId: mongoose.Types.ObjectId;
  year: number;
  month: number;
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  categoryBreakdown: ICategoryBreakdown[];
  transactionCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const CategoryBreakdownSchema = new Schema<ICategoryBreakdown>(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    name:       { type: String, required: true },
    amount:     { type: Number, required: true, default: 0 },
    count:      { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const MonthlySummarySchema = new Schema<IMonthlySummary>(
  {
    userId:           { type: Schema.Types.ObjectId, ref: 'User', required: true },
    year:             { type: Number, required: true },
    month:            { type: Number, required: true, min: 1, max: 12 },
    totalIncome:      { type: Number, required: true, default: 0 },
    totalExpenses:    { type: Number, required: true, default: 0 },
    netSavings:       { type: Number, required: true, default: 0 },
    categoryBreakdown: { type: [CategoryBreakdownSchema], default: [] },
    transactionCount: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

MonthlySummarySchema.index({ userId: 1, year: -1, month: -1 }, { unique: true });

const MonthlySummary: Model<IMonthlySummary> =
  (mongoose.models.MonthlySummary as Model<IMonthlySummary>) ??
  mongoose.model<IMonthlySummary>('MonthlySummary', MonthlySummarySchema);

export default MonthlySummary;
