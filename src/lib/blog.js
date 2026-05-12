import connectDB from "@/db/mongodb";
import BlogPost from "@/models/BlogPost";
import slugify from "slugify";

// CREATE
export async function createBlogPost(data) {
  await connectDB();

  const slug = slugify(data.title, {
    lower: true,
    strict: true,
  });

  const post = await BlogPost.create({
    title: data.title,
    slug,
    content: data.content,
  });

  return {
    ...post.toObject(),
    _id: post._id.toString(),
  };
}

// READ ALL
export async function getBlogPosts() {
  await connectDB();

  const posts = await BlogPost.find().sort({ createdAt: -1 }).lean();

  return posts.map((post) => ({
    ...post,
    _id: post._id.toString(),
  }));
}

// READ ONE
export async function getBlogPostBySlug(slug) {
  await connectDB();

  const post = await BlogPost.findOne({ slug }).lean();

  if (!post) return null;

  return {
    ...post,
    _id: post._id.toString(),
  };
}

// UPDATE
export async function updateBlogPost(id, data) {
  await connectDB();

  const updateData = { ...data };

  if (data.title) {
    updateData.slug = slugify(data.title, {
      lower: true,
      strict: true,
    });
  }

  const post = await BlogPost.findByIdAndUpdate(id, updateData, {
    new: true,
  }).lean();

  if (!post) return null;

  return {
    ...post,
    _id: post._id.toString(),
  };
}

// DELETE
export async function deleteBlogPost(id) {
  await connectDB();

  const post = await BlogPost.findByIdAndDelete(id);

  if (!post) return null;

  return {
    message: "Post deleted successfully",
    id,
  };
}
