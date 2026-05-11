import mongoose, { Document, Model, Schema } from 'mongoose';

export type ExpenseType = 'income' | 'expense';

export interface IExpense extends Document {
  userId: mongoose.Types.ObjectId;
  categoryId: mongoose.Types.ObjectId;
  type: ExpenseType;
  amount: number;
  description: string;
  date: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseSchema = new Schema<IExpense>(
  {
    userId:      { type: Schema.Types.ObjectId, ref: 'User', required: true },
    categoryId:  { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    type:        { type: String, enum: ['income', 'expense'], required: true },
    // Stored as integer cents (e.g. $12.50 → 1250) to avoid floating-point errors
    amount:      { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    date:        { type: Date, required: true },
    notes:       { type: String, trim: true },
  },
  { timestamps: true }
);

ExpenseSchema.index({ userId: 1, date: -1 });
ExpenseSchema.index({ userId: 1, categoryId: 1 });
ExpenseSchema.index({ userId: 1, date: 1 });

const Expense: Model<IExpense> =
  (mongoose.models.Expense as Model<IExpense>) ??
  mongoose.model<IExpense>('Expense', ExpenseSchema);

export default Expense;
