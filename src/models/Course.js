// src/models/Course.js
import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image_url: String,
  instructor: String,
  duration_weeks: Number,
  level: String,
  capacity: Number,
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Course || mongoose.model("Course", courseSchema);
