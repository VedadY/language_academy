import connectDB from "./mongodb";
import ContactMessage from "@/models/ContactMessage";

export async function createContactMessage(data) {
  await connectDB();

  const message = await ContactMessage.create(data);

  return JSON.parse(JSON.stringify(message));
}
