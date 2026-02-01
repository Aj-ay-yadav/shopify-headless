import { getBlogs } from "@/lib/shopify";
import Link from "next/link";

export default async function BlogListPage() {
  const blogs = await getBlogs();

  return (
    <div className="space-y-6">
      {blogs.map((blog) => (
        <Link
          key={blog.id}
          href={`/blogs/${blog.handle}`}
          className="block border p-4 hover:bg-gray-100 cursor-pointer"
        >
          <h2>{blog.title}</h2>
          <p>{blog.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}