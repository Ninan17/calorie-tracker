import mongoose from 'mongoose';

const foodSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    baseQuantity: { type: Number, required: true },
    unit: { type: String, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fat: { type: Number, required: true },
  },
  { timestamps: true }
);

const Food = mongoose.model('Food', foodSchema);

export default Food;
