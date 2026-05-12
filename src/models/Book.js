// src/models/Book.js
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image_url: String,
  author: String,
  pages: Number,
  language: String,
  stock: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Book || mongoose.model("Book", bookSchema);
