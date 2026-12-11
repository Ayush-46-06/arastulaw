import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, FileText } from 'lucide-react';

function formatDate(dateValue) {
  if (!dateValue) return 'Recent';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogCard({ blog }) {
  return (
    <article className="group flex flex-col rounded-xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#CBD5E1] transition-all duration-300">
      <Link to={`/blog/${blog.slug}`} className="block aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
        {blog.coverImage?.url ? (
          <img
            src={blog.coverImage.url}
            alt={blog.coverImage.alt || blog.title}
            className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF9F6] to-[#E2E8F0] text-[#1B2B48]/50 p-6">
            <FileText className="h-10 w-10 mb-2 stroke-[1.4]" />
            <span className="font-serif-brand text-lg text-[#1B2B48]/70">
              {blog.category}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-3">
          <span className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-2.5 py-0.5 font-medium text-[#9A7B4F]">
            {blog.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(blog.publishedAt || blog.createdAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {blog.readTimeMinutes || 3} min read
          </span>
        </div>

        <Link to={`/blog/${blog.slug}`}>
          <h3 className="font-serif-brand text-[21px] sm:text-2xl font-semibold text-[#1B2B48] leading-snug group-hover:text-[#9A7B4F] transition-colors line-clamp-2">
            {blog.title}
          </h3>
        </Link>

        <p className="mt-2.5 text-[13.5px] sm:text-sm text-[#5A6577] leading-relaxed line-clamp-3 flex-1 prose-mobile-justify">
          {blog.excerpt}
        </p>

        <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#2C3545] truncate max-w-[58%]">
            By {blog.author || 'Arastu Law Editorial'}
          </span>
          <Link
            to={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-1 font-medium text-[#1B2B48] hover:text-[#9A7B4F] transition-colors"
          >
            Read Article
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
