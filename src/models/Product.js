import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image_url: { type: String },
  type: { type: String, enum: ['course', 'book'], required: true },
  language: { type: String, default: 'انگلیسی' },
  instructor: { type: String }, // برای دوره
  author: { type: String },     // برای کتاب
  duration_weeks: { type: Number }, 
  pages: { type: Number },
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
