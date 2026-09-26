'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, User, Shield, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/blog-data';

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#F5F7FA]">Article Not Found</h2>
        <p className="text-xs text-[#8E9895]">
          The requested guide does not exist or has been relocated.
        </p>
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-[#D4F82A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      {/* Navigation */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center space-x-1.5 text-xs font-medium text-[#8E9895] hover:text-[#F5F7FA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Guides</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 pb-6 border-b border-white/[0.08]">
        <div className="flex items-center space-x-3 text-xs font-mono text-[#D4F82A] uppercase">
          <span>{post.category}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center space-x-4 text-xs text-[#8E9895] font-mono pt-2">
          <span>By {post.author}</span>
          <span>·</span>
          <span>{post.publishedDate}</span>
        </div>
      </div>

      {/* Article Body */}
      <div className="prose prose-invert text-xs sm:text-sm text-[#BAC2CC] leading-relaxed space-y-4 max-w-none">
        {post.content
          .trim()
          .split('\n\n')
          .map((block, idx) => {
            if (block.startsWith('### ')) {
              return (
                <h3 key={idx} className="text-base sm:text-lg font-bold text-[#F5F7FA] mt-6 mb-2">
                  {block.replace('### ', '')}
                </h3>
              );
            }
            if (block.startsWith('#### ')) {
              return (
                <h4 key={idx} className="text-sm sm:text-base font-bold text-[#D4F82A] mt-4 mb-1">
                  {block.replace('#### ', '')}
                </h4>
              );
            }
            if (block.startsWith('* ') || block.startsWith('- ')) {
              const items = block.split('\n').map((line) => line.replace(/^[*|-]\s*/, ''));
              return (
                <ul key={idx} className="list-disc list-inside space-y-1.5 pl-2 text-[#BAC2CC]">
                  {items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={idx} className="leading-relaxed">
                {block}
              </p>
            );
          })}
      </div>

      {/* Footer Info Box */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#F5F7FA]">Need to track your warranty?</div>
          <p className="text-xs text-[#8E9895] mt-0.5">
            Upload your invoice to AssureOne and let AI extract and track everything.
          </p>
        </div>
        <Link
          href="/products/add"
          className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-xl hover:bg-[#CCFF00] transition-colors shrink-0"
        >
          Add Product
        </Link>
      </div>
    </article>
  );
}
