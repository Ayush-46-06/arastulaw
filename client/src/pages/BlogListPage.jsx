import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock, Search, Sparkles, X } from 'lucide-react';
import { api } from '../api/client';
import { SEO_KEYWORDS } from '../data/siteConfig';
import BlogCard from '../components/blog/BlogCard';
import CategoryFilter from '../components/blog/CategoryFilter';
import Loader from '../components/common/Loader';
import AlertBanner from '../components/common/AlertBanner';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';

function formatDate(dateValue) {
  if (!dateValue) return 'Recent';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';
  const initialPage = Number.parseInt(searchParams.get('page') || '1', 10) || 1;

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [blogs, setBlogs] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setSearchInput(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;

    async function fetchBlogs() {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/blogs', {
          params: {
            q: searchParams.get('q') || undefined,
            category:
              searchParams.get('category') && searchParams.get('category') !== 'All'
                ? searchParams.get('category')
                : undefined,
            page: searchParams.get('page') || 1,
            limit: 9,
          },
        });
        if (!active) return;
        setBlogs(data.blogs || []);
        setLatestBlogs(data.latestBlogs || []);
        setCategories(data.categories || []);
        setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBlogs();
    return () => {
      active = false;
    };
  }, [searchParams]);

  function updateFilters(next) {
    const updated = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, val]) => {
      if (!val || val === 'All' || (key === 'page' && Number(val) === 1)) {
        updated.delete(key);
      } else {
        updated.set(key, String(val));
      }
    });
    setSearchParams(updated);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    updateFilters({ q: searchInput.trim(), page: 1 });
  }

  const activeCategory = searchParams.get('category') || 'All';
  const activeSearch = searchParams.get('q') || '';
  const showFeatured =
    !loading &&
    !activeSearch &&
    activeCategory === 'All' &&
    initialPage === 1 &&
    blogs.length > 1;
  const featuredBlog = showFeatured ? blogs[0] : null;
  const gridBlogs = showFeatured ? blogs.slice(1) : blogs;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
      <SeoHead
        title={activeCategory !== 'All' ? `${activeCategory} Articles` : 'Blog & Legal Insights'}
        description="Read legal insights, Indian case law updates, IBC insolvency commentary, IPR trademark guides, arbitration notes, and regulatory compliance updates by Arastu Law."
        keywords={[...SEO_KEYWORDS.blog, ...categories]}
        canonicalPath="/blog"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'Arastu Law Blog & Legal Insights',
              description:
                'Informational articles, Indian case law updates, and commentary on Corporate & IBC, IPR, Arbitration, Regulatory Compliance, and Constitutional & Civil laws.',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/` : 'https://arastulaw.com/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blog',
                  item: typeof window !== 'undefined' ? `${window.location.origin}/blog` : 'https://arastulaw.com/blog',
                },
              ],
            },
          ],
        }}
      />

      {/* Page Heading & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-10 animate-fade-up">
        <div className="max-w-2xl">
          <h1 className="font-serif-brand text-[32px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] mt-2">
            Blog &amp; Legal Insights
          </h1>
          <p className="mt-3 text-[14.5px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify">
            Research-driven articles, Supreme Court &amp; NCLT/NCLAT updates, IBC
            insolvency commentary, IPR protection notes, and regulatory insights across Indian
            corporate and civil law.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full md:w-80">
          <div className="relative">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search IBC, IPR, arbitration..."
              aria-label="Search legal blog articles"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-10 pr-9 py-2.5 text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:border-[#1B2B48] focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchInput('');
                  updateFilters({ q: '', page: 1 });
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1B2B48]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Category Filter */}
      <div className="mb-8 sm:mb-10">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={(category) => updateFilters({ category, page: 1 })}
        />
      </div>

      {error && <AlertBanner type="error" message={error} className="mb-8" />}

      {loading ? (
        <Loader label="Loading legal insights..." />
      ) : blogs.length > 0 ? (
        <div className="space-y-14">
          {/* Featured Latest Article */}
          {featuredBlog && (
            <Reveal>
              <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300">
                <Link
                  to={`/blog/${featuredBlog.slug}`}
                  className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#F1F5F9] overflow-hidden"
                >
                  {featuredBlog.coverImage?.url ? (
                    <img
                      src={featuredBlog.coverImage.url}
                      alt={featuredBlog.coverImage.alt || featuredBlog.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="h-full min-h-[260px] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF9F6] to-[#E2E8F0] text-[#1B2B48]/50 p-6">
                      <BookOpen className="h-12 w-12 mb-2 stroke-[1.4]" />
                      <span className="font-serif-brand text-xl">{featuredBlog.category}</span>
                    </div>
                  )}
                </Link>
                <div className="lg:col-span-6 p-5 sm:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 font-semibold text-[#9A7B4F]">
                      <Sparkles className="h-3 w-3" /> Featured &middot; {featuredBlog.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(featuredBlog.publishedAt || featuredBlog.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredBlog.readTimeMinutes || 3} min read
                    </span>
                  </div>
                  <Link to={`/blog/${featuredBlog.slug}`}>
                    <h2 className="font-serif-brand text-[25px] sm:text-4xl font-semibold text-[#1B2B48] leading-tight group-hover:text-[#9A7B4F] transition-colors">
                      {featuredBlog.title}
                    </h2>
                  </Link>
                  <p className="mt-3 text-[14px] sm:text-base text-[#5A6577] leading-relaxed prose-mobile-justify">
                    {featuredBlog.excerpt}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#2C3545]">
                      By {featuredBlog.author || 'Arastu Law Editorial'}
                    </span>
                    <Link
                      to={`/blog/${featuredBlog.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#1B2B48] hover:text-[#9A7B4F]"
                    >
                      Read Full Analysis <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Main Grid + Latest Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {gridBlogs.map((blog, idx) => (
                  <Reveal key={blog._id} delay={idx * 60}>
                    <BlogCard blog={blog} />
                  </Reveal>
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={initialPage <= 1}
                    onClick={() => updateFilters({ page: initialPage - 1 })}
                    className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13px] sm:text-sm font-medium text-[#1B2B48] disabled:opacity-40 hover:border-[#1B2B48] cursor-pointer"
                  >
                    Previous
                  </button>
                  <span className="text-[13px] sm:text-sm text-[#5A6577]">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={initialPage >= pagination.totalPages}
                    onClick={() => updateFilters({ page: initialPage + 1 })}
                    className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[13px] sm:text-sm font-medium text-[#1B2B48] disabled:opacity-40 hover:border-[#1B2B48] cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Latest Blogs & Practice Topics Rail */}
            <aside className="lg:col-span-4 space-y-6">
              {latestBlogs.length > 0 && (
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                    Recently Published
                  </p>
                  <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1 mb-4">
                    Latest Articles
                  </h2>
                  <ul className="divide-y divide-[#F1F5F9]">
                    {latestBlogs.map((item) => (
                      <li key={item._id} className="py-3.5 first:pt-0 last:pb-0">
                        <Link
                          to={`/blog/${item.slug}`}
                          className="group flex items-start gap-3"
                        >
                          {item.coverImage?.url && (
                            <img
                              src={item.coverImage.url}
                              alt={item.coverImage.alt || item.title}
                              className="h-14 w-16 rounded-md object-cover border border-[#E2E8F0] shrink-0"
                              loading="lazy"
                            />
                          )}
                          <div className="min-w-0">
                            <span className="text-[11px] font-medium text-[#9A7B4F]">
                              {item.category}
                            </span>
                            <p className="text-sm font-medium text-[#1B2B48] group-hover:text-[#9A7B4F] transition-colors line-clamp-2 leading-snug">
                              {item.title}
                            </p>
                            <span className="text-[11px] text-[#64748B]">
                              {formatDate(item.publishedAt || item.createdAt)}
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                  Popular Legal Topics
                </p>
                <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1 mb-3">
                  Browse Practice Areas
                </h2>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => updateFilters({ category: cat, page: 1 })}
                      className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#1B2B48] hover:border-[#9A7B4F] transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                  <p className="text-xs text-[#5A6577] leading-relaxed">
                    Looking for assistance on corporate compliance, IBC restructuring, IPR,
                    or commercial arbitration?
                  </p>
                  <Link
                    to="/contact"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1B2B48] hover:text-[#9A7B4F]"
                  >
                    Reach Out to Arastu Law <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-white border border-dashed border-[#CBD5E1] p-12 text-center">
          <BookOpen className="h-9 w-9 text-[#9A7B4F] mx-auto mb-3" />
          <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48]">
            {activeSearch || activeCategory !== 'All'
              ? 'No matching articles found'
              : 'Legal publications coming soon'}
          </h2>
          <p className="mt-2 text-sm text-[#5A6577] max-w-md mx-auto">
            {activeSearch || activeCategory !== 'All'
              ? 'Try clearing your filters or searching with different legal keywords.'
              : 'Our editorial team publishes commentary on IBC, IPR, arbitration, and corporate developments regularly. Check back soon.'}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {activeSearch || activeCategory !== 'All' ? (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setSearchParams({});
                }}
                className="rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] cursor-pointer"
              >
                Reset Filters
              </button>
            ) : (
              <Link
                to="/about"
                className="rounded-lg bg-[#1B2B48] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
              >
                Explore Practice Areas
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
