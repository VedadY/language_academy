import { courses } from "@/data/courses";

export default function CoursePage({ params }) {

    const course = courses.find(c => c.slug === params.slug);

    if (!course) {
        return <div className="p-20 text-center">دوره پیدا نشد</div>
    }

    return (

        <div className="max-w-4xl mx-auto py-20 px-4">

            <h1 className="text-3xl font-bold mb-6">
                {course.title}
            </h1>

            <p className="text-gray-600 mb-6">
                {course.description}
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                ثبت نام در دوره
            </button>

        </div>

    )

}
