"use client";

import { useEffect, useRef, useState } from "react";
import { createPostAction } from "@/actions/blogActions";

export default function BlogEditor() {

  const editorRef = useRef(null);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [cover, setCover] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    const initEditor = async () => {

      const EditorJS = (await import("@editorjs/editorjs")).default;
      const Header = (await import("@editorjs/header")).default;
      const Paragraph = (await import("@editorjs/paragraph")).default;
      const List = (await import("@editorjs/list")).default;
      const Quote = (await import("@editorjs/quote")).default;

      if (!editorRef.current) {

        const editor = new EditorJS({

          holder: "editorjs",

          placeholder: "شروع به نوشتن مقاله کنید...",

          tools: {

            header: {
              class: Header,
              inlineToolbar: true
            },

            paragraph: {
              class: Paragraph,
              inlineToolbar: true
            },

            list: {
              class: List,
              inlineToolbar: true
            },

            quote: {
              class: Quote,
              inlineToolbar: true
            }

          }

        });

        editorRef.current = editor;
      }

    };

    initEditor();

    return () => {

      if (editorRef.current && editorRef.current.destroy) {
        editorRef.current.destroy();
      }

    };

  }, []);


  const handleSave = async () => {

    try {

      setLoading(true);

      const content = await editorRef.current.save();

      const res = await createPostAction({

        title,
        excerpt,
        category,
        tags: tags.split(","),
        coverImage: cover,
        content

      });

      console.log(res);

      alert("✅ مقاله با موفقیت ذخیره شد");

      setTitle("");
      setExcerpt("");
      setCategory("");
      setTags("");
      setCover("");

      await editorRef.current.clear();

    } catch (err) {

      console.error(err);
      alert("❌ خطا در ذخیره مقاله");

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="max-w-5xl mx-auto py-16 px-6">

      <h1 className="text-4xl font-black mb-12">
        ایجاد مقاله جدید
      </h1>

      {/* title */}

      <input
        type="text"
        placeholder="عنوان مقاله"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        className="w-full border rounded-xl p-4 mb-6 outline-none focus:ring-2 focus:ring-blue-500"
      />


      {/* excerpt */}

      <textarea
        placeholder="خلاصه کوتاه مقاله (برای سئو و کارت بلاگ)"
        value={excerpt}
        onChange={(e)=>setExcerpt(e.target.value)}
        className="w-full border rounded-xl p-4 mb-6 outline-none h-28"
      />


      {/* cover */}

      <input
        type="text"
        placeholder="لینک تصویر کاور"
        value={cover}
        onChange={(e)=>setCover(e.target.value)}
        className="w-full border rounded-xl p-4 mb-6 outline-none"
      />


      {/* category */}

      <input
        type="text"
        placeholder="دسته بندی (مثال: grammar)"
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
        className="w-full border rounded-xl p-4 mb-6 outline-none"
      />


      {/* tags */}

      <input
        type="text"
        placeholder="تگ ها (با کاما جدا کن)"
        value={tags}
        onChange={(e)=>setTags(e.target.value)}
        className="w-full border rounded-xl p-4 mb-10 outline-none"
      />


      {/* editor */}

      <div className="border rounded-2xl p-8 bg-white min-h-[400px] mb-10">

        <div id="editorjs"></div>

      </div>


      {/* save button */}

      <button
        onClick={handleSave}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold disabled:opacity-50"
      >

        {loading ? "در حال ذخیره..." : "انتشار مقاله"}

      </button>

    </div>

  );

}
