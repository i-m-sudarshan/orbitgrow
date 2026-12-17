import BlogSidebar from "@/components/blogs/blogSidebar";
import PageTitle from "@/components/pageTitle";
import { formatBlogDate } from "@/lib/formatBlogDate";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { notFound } from "next/navigation";
import React from "react";

export async function generateMetadata({ params }) {
  noStore();
  const { data } = await supabase
    .from("blogs")
    .select("meta_title, meta_description")
    .eq("id", params.id)
    .eq("published", true)
    .maybeSingle();

  if (!data) {
    return { title: "Blog post" };
  }

  return {
    title: data.meta_title,
    description: data.meta_description ?? undefined,
  };
}

const BlogPostPage = async ({ params }) => {
  noStore();
  const { data: post, error } = await supabase
    .from("blogs")
    .select(
      "id, meta_title, meta_description, content, image_url, author_name, created_at"
    )
    .eq("id", params.id)
    .eq("published", true)
    .maybeSingle();

  if (error || !post) {
    notFound();
  }

  const dateLabel = formatBlogDate(post.created_at);

  return (
    <>
      <PageTitle title={post.meta_title} currentPage={"Blog"} />
      <section className="blog__details py__130">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <article className="first__para">
                <p className="mb-3">
                  <Link href="/blog" className="text-decoration-none">
                    ← Back to blog
                  </Link>
                </p>
                {post.image_url ? (
                  <img
                    src={post.image_url}
                    alt=""
                    className="w-100 thumb__img mb-4"
                  />
                ) : null}
                <ul className="d-flex flex-wrap gap-4 list-unstyled mb-4">
                  {post.author_name ? (
                    <li className="d-flex align-items-center gap-2">
                      <img src="/icons/user-black.svg" alt="" />
                      <span>{post.author_name}</span>
                    </li>
                  ) : null}
                  {dateLabel ? (
                    <li className="d-flex align-items-center gap-2">
                      <img src="/icons/clender.svg" alt="" />
                      <span>{dateLabel}</span>
                    </li>
                  ) : null}
                </ul>
                <h1 className="t__54 mb-4">{post.meta_title}</h1>
                {post.meta_description ? (
                  <p className="lead text-muted mb-4">{post.meta_description}</p>
                ) : null}
                {post.content ? (
                  <div
                    className="blog-post-content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                ) : null}
              </article>
            </div>
            <div className="col-lg-4 mt-5 mt-lg-0">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPostPage;
