"use client";

import { useState } from "react";
import { BookOpen, Clock, User } from "lucide-react";
import { SITE_DATA } from "@/data";

export default function BlogsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(
    SITE_DATA.blogs[0]?.id || null
  );

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Health Articles &amp; Wellness Guides
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Practical medical awareness and preventive care tips from Chauhan
            Medical Store.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {SITE_DATA.blogs.map((blog) => {
            const isExpanded = expandedId === blog.id;
            return (
              <article
                key={blog.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="grid md:grid-cols-12">
                  <div className="md:col-span-4">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full min-h-[220px] w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 md:col-span-8">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                      <span className="rounded-full bg-sky-100 px-3 py-0.5 text-sky-800">
                        {blog.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {blog.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5" /> {blog.author}
                      </span>
                      <span>{blog.date}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                      {blog.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">{blog.excerpt}</p>

                    {isExpanded && (
                      <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
                        {blog.content.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : blog.id)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {isExpanded ? "Show Less" : "Read Full Article"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
