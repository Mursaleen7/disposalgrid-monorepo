import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "./data";

export const metadata = {
  title: "Disposal Guides & Blog | DisposalGrid",
  description: "Accurate, up-to-date guides on how to properly dispose of tricky items in the US.",
};

export default function BlogIndex() {
  const posts = BLOG_POSTS;

  return (
    <div className="w-full min-h-screen bg-[#FFFFFF] text-[#1A1A1A] font-sans">
      {/* ━━━ Hero / Title Area ━━━ */}
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 pt-[120px] pb-4">
        <h1 className="text-[56px] md:text-[72px] font-light text-[#1A1A1A] tracking-[-1px] leading-none mb-16 text-left">
          Disposal Guides
        </h1>
        
        {/* Navigation Tabs */}
        <div className="flex gap-8 border-b border-[#E5E5E5]">
          <button className="pb-4 text-[16px] font-bold text-[#1A1A1A] border-b-[3px] border-[#1A1A1A] hover:text-[#0C3839] transition-colors">
            All Articles
          </button>
          <button className="pb-4 text-[16px] font-medium text-[#666666] hover:text-[#1A1A1A] transition-colors">
            Recycling Guides
          </button>
          <button className="pb-4 text-[16px] font-medium text-[#666666] hover:text-[#1A1A1A] transition-colors">
            Hazardous Waste
          </button>
        </div>
      </div>

      {/* ━━━ Content Section (The News Feed) ━━━ */}
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 pb-[160px]">
        <div className="flex flex-col">
          {posts && posts.map((post) => {
            const postDate = new Date(post.date);
            const dateStr = postDate.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            });

            return (
              <div key={post.slug} className="py-10 border-b border-[#E5E5E5] group">
                <div className="text-[14px] text-[#666666] font-medium mb-3">
                  {dateStr} <span className="mx-2 text-[#E5E5E5]">|</span> {post.category}
                </div>
                <Link href={`/blog/${post.slug}`} className="inline-block">
                  <h3 className="text-[26px] md:text-[32px] font-medium text-[#1A1A1A] leading-[1.15] tracking-tight group-hover:text-[#0C3839] group-hover:underline decoration-1 underline-offset-4 transition-all">
                    {post.title}
                  </h3>
                </Link>
                <div className="text-[16px] text-[#666666] mt-4 font-light max-w-[800px] leading-[1.6]">
                  {post.desc}
                </div>
              </div>
            );
          })}
        </div>

        {(!posts || posts.length === 0) && (
          <div className="py-[80px] text-left">
            <h3 className="text-[24px] font-medium text-[#1A1A1A] mb-3">No posts yet</h3>
            <p className="text-[16px] text-[#666666]">
              Check back soon for more disposal guides.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {posts && posts.length > 0 && (
          <div className="mt-16 flex justify-start">
            <button className="px-10 py-3.5 rounded-full border border-[#1A1A1A] text-[#1A1A1A] text-[15px] font-medium hover:bg-[#F4F5F6] transition-colors duration-300">
              Load more
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
