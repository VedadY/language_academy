import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getHomeData } from "@/lib/home";

export default async function Blog() {
      const { courses, posts } = await getHomeData();

  return (
    <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">آخرین مقالات</h2>
              <p className="text-gray-500">نکات و راهنماهای یادگیری زبان</p>
            </div>
            <Link href="/blog" className="hidden sm:flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
              همه مقالات
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map(post => (
              <article key={post._id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden h-44">
                  <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/95 text-gray-600 text-xs px-3 py-1 rounded-full">{post.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-2 leading-6 line-clamp-2">{post.title}</h3>
                  <p className="text-sm text-gray-500 mb-4 leading-6 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{post.author}</span>
                    <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium">ادامه مطلب ←</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
  )
}
