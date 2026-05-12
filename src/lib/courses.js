import connectDB from "@/db/mongodb";
import Course from "@/models/Course";
import slugify from "slugify";


// CREATE
export async function createCourse(data) {
  await connectDB();

  const slug = slugify(data.title, {
    lower: true,
    strict: true,
  });

  const course = await Course.create({
    ...data,
    slug,
  });

  return {
    ...course.toObject(),
    _id: course._id.toString(),
  };
}


// READ ALL
export async function getCourses() {
  await connectDB();

  const courses = await Course.find().sort({ createdAt: -1 }).lean();

  return courses.map((course) => ({
    ...course,
    _id: course._id.toString(),
  }));
}


// READ ONE (by slug)
export async function getCourseBySlug(slug) {
  await connectDB();

  const course = await Course.findOne({ slug }).lean();

  if (!course) return null;

  return {
    ...course,
    _id: course._id.toString(),
  };
}


// UPDATE
export async function updateCourse(id, data) {
  await connectDB();

  const updateData = { ...data };

  if (data.title) {
    updateData.slug = slugify(data.title, {
      lower: true,
      strict: true,
    });
  }

  const course = await Course.findByIdAndUpdate(id, updateData, {
    new: true,
  }).lean();

  if (!course) return null;

  return {
    ...course,
    _id: course._id.toString(),
  };
}


// DELETE
export async function deleteCourse(id) {
  await connectDB();

  const course = await Course.findByIdAndDelete(id);

  if (!course) return null;

  return {
    message: "Course deleted successfully",
    id,
  };
}
