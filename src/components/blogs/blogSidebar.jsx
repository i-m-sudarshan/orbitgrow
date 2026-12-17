import { formatBlogDate } from "@/lib/formatBlogDate";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import React from "react";

const FALLBACK_IMAGE = "/images/blogs/blog-1.png";

const BlogSidebar = async () => {
  noStore();
  const { data: posts } = await supabase
    .from("blogs")
    .select("id, meta_title, created_at, image_url")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(4);

  const items = posts ?? [];

  return (
    <aside className="sidebar">
      <div className="latest__post ">
        <h5 className="t__22">Latest Posts</h5>
        <ul>
          {items.length === 0 ? (
            <li>
              <p className="mb-0 small text-muted">No posts yet.</p>
            </li>
          ) : (
            items.map((post) => {
              const img = post.image_url?.trim() ? post.image_url : FALLBACK_IMAGE;
              const dateLabel = formatBlogDate(post.created_at);
              return (
                <li key={post.id}>
                  <Link href={`/blog/${post.id}`}>
                    <img
                      src={img}
                      alt=""
                      className="thumb__img"
                    />
                  </Link>
                  <div>
                    <Link href={`/blog/${post.id}`}>{post.meta_title}</Link>
                    {dateLabel ? (
                      <p>
                        <img src="/icons/clender.svg" alt="" />
                        <span>{dateLabel}</span>
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </aside>
  );
};

export default BlogSidebar;
