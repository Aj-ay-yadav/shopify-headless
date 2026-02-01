// Blog Detail Page

import { getBlogs } from "@/lib/shopify";
import Link from "next/link";

interface Props {
  params: {
    handle: string;
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const blogs = await getBlogs();
  const blog = blogs.find((b) => b.handle === params.handle);

  if (!blog) {
    return (
      <div>
        <Link href="/blogs">← Back to Blogs</Link>
        <p>Blog not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/blogs">← Back to Blogs</Link>
      <div className="border p-4">
        <h1>{blog.title}</h1>
        <p>{blog.excerpt}</p>
        <div className="mt-4">{blog.content}</div>
      </div>
    </div>
  );
}