import Link from "next/link";
import React from "react";

const FALLBACK_IMAGE = "/images/blogs/blog-1.png";

const BlogCard = ({ title, dateLabel, imgSrc, href }) => {
  const image = imgSrc?.trim() ? imgSrc : FALLBACK_IMAGE;

  return (
    <div className="blogs__wapper_card">
      <Link href={href}>
        <img src={image} alt={title} className="card__thumb" />
      </Link>
      <div>
        <Link href={href} className="card__title t__28">
          {title}
        </Link>
        {dateLabel ? (
          <div className="d-flex card__author">
            <p>
              <img src="/icons/clender.svg" alt="" />
              <span>{dateLabel}</span>
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default BlogCard;
