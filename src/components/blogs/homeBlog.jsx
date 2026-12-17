import { formatBlogDate } from "@/lib/formatBlogDate";
import { supabase } from "@/lib/supabaseClient";
import SlideDown from "@/utils/animations/slideDown";
import SlideUp from "@/utils/animations/slideUp";
import { unstable_noStore as noStore } from "next/cache";
import React from "react";
import BlogCard from "./blogCard";

const HomeBlog = async ({ className }) => {
  noStore();
  const { data: posts } = await supabase
    .from("blogs")
    .select("id, meta_title, created_at, image_url")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(3);

  const items = posts ?? [];

  return (
    <section className={`blogs ${className}`}>
      <div className="container">
        <SlideDown className="blogs__title">
          <h1 className="title text-center">
            See our latest daily blog and news from us
          </h1>
        </SlideDown>
        <div className="blogs__wapper">
          <div className="row">
            {items.length === 0 ? (
              <div className="col-12 text-center text-muted-foreground">
                <p>No published posts yet.</p>
              </div>
            ) : (
              items.map((post, index) => (
                <SlideUp
                  key={post.id}
                  className="col-lg-4 col-md-6 mb-lg-0 mb-5"
                  delay={index + 1}
                >
                  <BlogCard
                    title={post.meta_title}
                    dateLabel={formatBlogDate(post.created_at)}
                    imgSrc={post.image_url}
                    href={`/blog/${post.id}`}
                  />
                </SlideUp>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBlog;
