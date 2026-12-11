import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { api } from '../../api/client';

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/blogs', {
          params: { q: trimmed, limit: 5 },
        });
        setResults(data.blogs || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/blog?q=${encodeURIComponent(trimmed)}` : '/blog');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1B2B48]/40 backdrop-blur-[2px] px-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-white border border-[#E2E8F0] shadow-xl overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#E2E8F0] px-4">
          <Search className="h-5 w-5 text-[#64748B] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search legal articles, IBC, IPR, arbitration..."
            className="w-full px-3 py-4 text-sm text-[#1B2B48] placeholder:text-[#94A3B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#1B2B48]"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="max-h-80 overflow-y-auto p-3">
          {loading ? (
            <p className="px-3 py-6 text-center text-sm text-[#64748B]">Searching articles...</p>
          ) : query.trim() && results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[#64748B]">
              No published articles matched "{query.trim()}".
            </p>
          ) : results.length > 0 ? (
            <ul className="divide-y divide-[#F1F5F9]">
              {results.map((post) => (
                <li key={post._id}>
                  <Link
                    to={`/blog/${post.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#9A7B4F]">
                        {post.category}
                      </span>
                      <p className="truncate text-sm font-medium text-[#1B2B48]">{post.title}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#64748B] shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-3 py-5 text-sm text-[#5A6577] flex items-center justify-between">
              <span>Type keywords to search published legal insights.</span>
              <Link
                to="/blog"
                onClick={onClose}
                className="font-medium text-[#1B2B48] hover:underline"
              >
                Browse all blogs
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
