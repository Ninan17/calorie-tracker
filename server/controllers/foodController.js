import Food from "../models/Food.js";
import FoodLog from "../models/FoodLog.js";

// ➕ Add Food
export const addFood = async (req, res) => {
  try {
    const { name, baseQuantity, unit, calories, protein, carbs, fat } = req.body;
    const food = await Food.create({ name, baseQuantity, unit, calories, protein, carbs, fat });
    res.status(201).json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📋 Get Foods
export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✏️ Update Food + Sync All Related Logs
export const updateFood = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, baseQuantity, unit, calories, protein, carbs, fat } = req.body;

    const food = await Food.findById(id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    // Update food fields
    food.name = name || food.name;
    food.baseQuantity = baseQuantity || food.baseQuantity;
    food.unit = unit || food.unit;
    food.calories = calories || food.calories;
    food.protein = protein || food.protein;
    food.carbs = carbs || food.carbs;
    food.fat = fat || food.fat;
    await food.save();

    // 🔁 Update all related FoodLogs
    const logs = await FoodLog.find({ foodId: id });
    for (const log of logs) {
      const ratio = log.quantity / food.baseQuantity;
      log.totalCalories = Number((food.calories * ratio).toFixed(2));
      log.totalProtein = Number((food.protein * ratio).toFixed(2));
      log.totalCarbs = Number((food.carbs * ratio).toFixed(2));
      log.totalFat = Number((food.fat * ratio).toFixed(2));
      await log.save();
    }

    res.json({ message: "Food and linked logs updated successfully", food });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete Food
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    // Optionally delete linked logs too
    await FoodLog.deleteMany({ foodId: food._id });
    await food.deleteOne();

    res.json({ message: "Food and related logs deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
