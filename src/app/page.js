import Hero from "@/components/homepage/Hero";
import Features from "@/components/homepage/Features";
import CtaBanner from "@/components/homepage/CtaBanner";
import Blog from "@/components/homepage/Blog";
import Testimonials from "@/components/homepage/Testimonials";
import CoursesSlider from "@/components/homepage/CoursesSlider";
import { getCourses } from "@/lib/courses";

export default async function Home() {
    const courses = await getCourses();

  return (
    <div className="overflow-x-hidden" dir="rtl">

      {/* Hero */}
      <Hero />

      {/* Features */}
      <Features />

      {/* Slider */}
      <CoursesSlider courses={courses}/>

      {/* CTA Banner */}
      <CtaBanner />

      {/* Blog */}
      <Blog />

      {/* Testimonials */}
      <Testimonials />

    </div>
  );
}

