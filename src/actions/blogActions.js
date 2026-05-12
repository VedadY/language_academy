"use server";

import { createBlogPost } from "@/lib/blog";

export async function createPostAction(data) {
  const post = await createBlogPost(data);

  return {
    success: true,
    post,
  };
}
