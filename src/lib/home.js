import connectDB from "@/db/mongodb";
import Course from "@/models/Course";
import BlogPost from "@/models/BlogPost";

export async function getHomeData() {
  await connectDB();

  const courses = await Course.find({ is_active: true })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  const posts = await BlogPost.find({ published: true })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  return {
    courses: courses.map((c) => ({
      ...c,
      _id: c._id.toString(),
    })),
    posts: posts.map((p) => ({
      ...p,
      _id: p._id.toString(),
    })),
  };
}
