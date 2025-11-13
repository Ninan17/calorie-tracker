import express from "express";
import { addFood, getFoods, updateFood, deleteFood } from "../controllers/foodController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Add or Get Foods
router.route("/")
  .post(protect, addFood)
  .get(protect, getFoods);

// Update or Delete Food
router.route("/:id")
  .put(protect, updateFood)
  .delete(protect, deleteFood);

export default router;
