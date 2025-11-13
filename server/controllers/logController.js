// server/controllers/logController.js
import Food from '../models/Food.js';
import FoodLog from '../models/FoodLog.js';

// ➕ Add a food log
export const addLog = async (req, res) => {
  try {
    const { foodId, date, quantity } = req.body;
    const food = await Food.findById(foodId);
    if (!food) return res.status(404).json({ message: 'Food not found' });

    const ratio = quantity / food.baseQuantity;
    const totalCalories = Number((food.calories * ratio).toFixed(2));
    const totalProtein = Number((food.protein * ratio).toFixed(2));
    const totalCarbs = Number((food.carbs * ratio).toFixed(2));
    const totalFat = Number((food.fat * ratio).toFixed(2));

    const log = await FoodLog.create({
      userId: req.user._id,
      foodId,
      date,
      quantity,
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
    });

    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📅 Get all logs for a specific date
export const getLogsByDate = async (req, res) => {
  try {
    const { date } = req.query;
    const logs = await FoodLog.find({ userId: req.user._id, date }).populate('foodId');

    const totals = logs.reduce(
      (acc, l) => {
        acc.totalCalories += l.totalCalories;
        acc.totalProtein += l.totalProtein;
        acc.totalCarbs += l.totalCarbs;
        acc.totalFat += l.totalFat;
        return acc;
      },
      { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 }
    );

    res.json({ logs, totals });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✏️ Update a log by ID (for editing quantity)
export const updateLog = async (req, res) => {
  try {
    const { quantity } = req.body;
    const log = await FoodLog.findById(req.params.id).populate('foodId');
    if (!log) return res.status(404).json({ message: 'Log not found' });

    const ratio = quantity / log.foodId.baseQuantity;
    log.quantity = quantity;
    log.totalCalories = Number((log.foodId.calories * ratio).toFixed(2));
    log.totalProtein = Number((log.foodId.protein * ratio).toFixed(2));
    log.totalCarbs = Number((log.foodId.carbs * ratio).toFixed(2));
    log.totalFat = Number((log.foodId.fat * ratio).toFixed(2));

    await log.save();
    res.json(log);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete a log
export const deleteLog = async (req, res) => {
  try {
    const log = await FoodLog.findById(req.params.id);
    if (!log) return res.status(404).json({ message: 'Log not found' });
    await log.remove();
    res.json({ message: 'Log deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
