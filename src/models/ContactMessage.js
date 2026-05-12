import mongoose from "mongoose";

const ContactMessageSchema = new mongoose.Schema({
  name: String,
  phone: String,
  subject: String,
  message: String,
  created_at: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", ContactMessageSchema);
