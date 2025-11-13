import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
  date: { type: String, required: true },
  quantity: { type: Number, required: true },
  totalCalories: Number,
  totalProtein: Number,
  totalCarbs: Number,
  totalFat: Number
}, { timestamps: true });

export default mongoose.model('FoodLog', logSchema);
