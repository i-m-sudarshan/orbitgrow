import BlogCard from "@/components/blogs/blogCard";
import BlogSidebar from "@/components/blogs/blogSidebar";
import PageTitle from "@/components/pageTitle";
import { formatBlogDate } from "@/lib/formatBlogDate";
import { supabase } from "@/lib/supabaseClient";
import SlideDown from "@/utils/animations/slideDown";
import { unstable_noStore as noStore } from "next/cache";
import React from "react";

const Blog = async () => {
  noStore();
  const { data: blogs, error } = await supabase
    .from("blogs")
    .select("id, meta_title, created_at, image_url")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Blog list fetch error:", error);
  }

  const posts = blogs ?? [];

  return (
    <>
      <PageTitle title={"Blog"} currentPage={"Blog"} />
      <section className="all__blog py__130">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row">
                {posts.length === 0 ? (
                  <div className="col-12">
                    <p className="text-muted-foreground px-3">
                      No published posts yet. Check back soon.
                    </p>
                  </div>
                ) : (
                  posts.map((post, index) => (
                    <SlideDown
                      key={post.id}
                      className="col-md-6"
                      delay={index + 1}
                    >
                      <BlogCard
                        title={post.meta_title}
                        dateLabel={formatBlogDate(post.created_at)}
                        imgSrc={post.image_url}
                        href={`/blog/${post.id}`}
                      />
                    </SlideDown>
                  ))
                )}
              </div>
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

export default Blog;
