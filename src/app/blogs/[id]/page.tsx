import React from "react";
import { useParams } from "react-router-dom";
import { blogsData } from "@/constants/blog-data";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";
import BlogDetailClient from "./BlogDetailClient";

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const blog = blogsData.find((b) => b.id === Number(id));

  if (!blog) {
    return <div className="h-screen flex items-center justify-center bg-white dark:bg-neutral-950">Article Not Found</div>;
  }

  return (
    <main className="relative min-h-screen bg-white dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100">
      <HeroNavbar />

      {/* Background Grid Pattern */}
      <div className="fixed inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none z-0"
        style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: "10px 10px" }}
      />

      <BlogDetailClient blog={blog} />

      <Footer />
    </main>
  );
}
