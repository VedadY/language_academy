import connectDB from "@/db/mongodb";
import Product from "@/models/Product"; // مدل رو از فایل خودش ایمپورت کن

export async function getProducts() {
  await connectDB();
  try {
    // گرفتن همه محصولات فعال
    const products = await Product.find({ is_active: true }).lean();
    
    // تبدیل آبجکت‌های مونگو به فرمت استاندارد JS برای جلوگیری از ارورهای سریالایز کردن
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
