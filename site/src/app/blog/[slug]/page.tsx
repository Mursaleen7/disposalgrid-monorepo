import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "../data";
import ReactMarkdown from 'react-markdown';

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="bg-uber-black pt-[120px] pb-[64px] px-6 lg:px-12">
        <div className="max-w-[1248px] mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[14px] text-uber-gray-400 hover:text-white mb-6 transition-colors"
          >
            ← Back to Guides
          </Link>
          <h1 className="text-[44px] md:text-[52px] font-bold text-white tracking-[-1.5px] leading-[1.05] mb-5">
            {post.title}
          </h1>
          <p className="text-[18px] text-uber-gray-400 mb-2">{post.date}</p>
          <p className="text-[16px] text-uber-gray-400">
            {post.category}
          </p>
        </div>
      </div>

      <div className="max-w-[1248px] mx-auto px-6 lg:px-12 py-[64px]">
        <div className="prose prose-lg max-w-none prose-headings:text-uber-black prose-p:text-uber-gray-600 prose-a:text-rubicon-teal prose-a:font-medium prose-strong:text-uber-black">
          <ReactMarkdown>{post.content}</ReactMarkdown>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              href="/blog"
              className="inline-flex items-center h-12 px-8 bg-uber-black text-white text-[14px] font-medium rounded-uber-pill hover:bg-uber-gray-800 transition-colors"
            >
              View All Guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
