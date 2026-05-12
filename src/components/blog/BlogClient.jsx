"use client";

import { useState, useEffect } from "react";
import { Search, Calendar, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogClient({ posts }) {

  const [filtered, setFiltered] = useState(posts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("همه");

  const categories = [
    "همه",
    ...Array.from(new Set(posts.map((p) => p.category))),
  ];

  useEffect(() => {

    let result = posts;

    if (category !== "همه") {
      result = result.filter((p) => p.category === category);
    }

    if (search.trim()) {
      result = result.filter(
        (p) =>
          p.title.includes(search) ||
          p.excerpt.includes(search)
      );
    }

    setFiltered(result);

  }, [search, category, posts]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-gray-50 pt-24" dir="rtl">

      {/* Hero */}

      <div className="bg-linear-to-l from-blue-700 to-blue-500 py-16">

        <div className="max-w-7xl mx-auto px-4 text-center">

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            وبلاگ آکادمی زبان
          </h1>

          <p className="text-white/80 mb-8">
            مقالات و راهنماهای یادگیری زبان
          </p>

          <div className="max-w-xl mx-auto relative">

            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

            <input
              type="text"
              placeholder="جستجو در مقالات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-xl bg-white"
            />

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Categories */}

        <div className="flex flex-wrap gap-2 mb-10">

          {categories.map((cat) => (

            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm ${
                category === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white border"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>

        {/* Featured */}

        {featured && (

          <article className="bg-white rounded-2xl overflow-hidden mb-10 grid md:grid-cols-2">

            <div className="relative h-64">

              <Image
                src={featured.cover_image}
                alt={featured.title}
                fill
                className="object-cover"
              />

            </div>

            <div className="p-8">

              <span className="text-blue-600 text-xs">
                {featured.category}
              </span>

              <h2 className="text-2xl font-bold mt-3 mb-4">
                {featured.title}
              </h2>

              <p className="text-gray-500 mb-6">
                {featured.excerpt}
              </p>

              <Link
                href={`/blog/${featured.slug}`}
                className="text-blue-600"
              >
                ادامه مطلب
              </Link>

            </div>

          </article>

        )}

        {/* Posts */}

        <div className="grid md:grid-cols-3 gap-6">

          {rest.map((post) => (

            <article
              key={post._id}
              className="bg-white rounded-xl overflow-hidden border"
            >

              <div className="relative h-44">

                <Image
                  src={post.cover_image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-5">

                <h3 className="font-bold mb-2 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex justify-between text-xs text-gray-400">

                  <span>{post.author}</span>

                  <span>
                    {formatDate(post.created_at)}
                  </span>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

    </div>
  );
}
