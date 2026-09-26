'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/blog-data';

export default function BlogListPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Knowledge Base
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          Warranty & Hardware Guides
        </h1>
        <p className="text-sm sm:text-base text-[#8E9895] leading-relaxed">
          In-depth, practical articles on consumer rights, receipt preservation, and navigating
          manufacturer warranty claims.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group p-6 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#8E9895] font-mono">
                <span className="text-[#D4F82A] font-medium">{post.category}</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-lg font-bold text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors mt-2">
                {post.title}
              </h2>

              <p className="text-xs text-[#8E9895] mt-2 leading-relaxed">{post.summary}</p>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <span className="text-[#8E9895] font-mono">{post.publishedDate}</span>
              <span className="text-[#D4F82A] font-semibold group-hover:underline flex items-center gap-1">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
