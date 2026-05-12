import { getBlogPosts } from "@/lib/blog";
import BlogClient from "@/components/blog/BlogClient";

export default async function BlogPage() {

  const posts = await getBlogPosts();

  return <BlogClient posts={posts} />;
}
