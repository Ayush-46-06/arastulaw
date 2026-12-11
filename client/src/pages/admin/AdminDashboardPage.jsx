import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  Eye,
  FileText,
  LogOut,
  Mail,
  Plus,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import SeoHead from '../../components/common/SeoHead';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('blogs');
  const [blogs, setBlogs] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [integrations, setIntegrations] = useState({ cloudinary: false, brevo: false });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  async function loadDashboard() {
    setLoading(true);
    try {
      const [blogsRes, inquiriesRes, statusRes] = await Promise.all([
        api.get('/blogs/admin/all'),
        api.get('/contact'),
        api.get('/auth/integrations'),
      ]);
      setBlogs(blogsRes.data.blogs || []);
      setInquiries(inquiriesRes.data.inquiries || []);
      setIntegrations(statusRes.data.integrations || { cloudinary: false, brevo: false });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function handleToggleBlogStatus(blog) {
    try {
      const { data } = await api.patch(`/blogs/${blog._id}/status`);
      setBlogs((prev) => prev.map((item) => (item._id === blog._id ? data.blog : item)));
      setMessage({
        type: 'success',
        text: `"${data.blog.title}" is now ${data.blog.status}.`,
      });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  async function handleDeleteBlog(blog) {
    const confirmed = window.confirm(
      `Delete "${blog.title}"? This also removes its uploaded Cloudinary images.`
    );
    if (!confirmed) return;

    try {
      await api.delete(`/blogs/${blog._id}`);
      setBlogs((prev) => prev.filter((item) => item._id !== blog._id));
      setMessage({ type: 'success', text: 'Blog post deleted.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  async function handleToggleInquiryStatus(inquiry) {
    try {
      const { data } = await api.patch(`/contact/${inquiry._id}/status`);
      setInquiries((prev) =>
        prev.map((item) => (item._id === inquiry._id ? data.inquiry : item))
      );
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SeoHead title="Admin Dashboard" noindex />
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
            Admin Dashboard
          </p>
          <h1 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#1B2B48] mt-1">
            Welcome, {user?.name || 'Admin'}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${integrations.cloudinary
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
            >
              {integrations.cloudinary ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5" />
              )}
              Cloudinary: {integrations.cloudinary ? 'Connected' : 'Configure .env keys'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${integrations.brevo
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
            >
              {integrations.brevo ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5" />
              )}
              Brevo Email: {integrations.brevo ? 'Connected' : 'Configure .env keys'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/blogs/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#121E33] transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Blog Post
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-medium text-[#2C3545] hover:border-[#1B2B48] cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {message && (
        <AlertBanner type={message.type} message={message.text} className="mt-6" />
      )}

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-2 border-b border-[#E2E8F0]">
        <button
          type="button"
          onClick={() => setActiveTab('blogs')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${activeTab === 'blogs'
              ? 'border-[#1B2B48] text-[#1B2B48]'
              : 'border-transparent text-[#64748B] hover:text-[#1B2B48]'
            }`}
        >
          <FileText className="h-4 w-4" />
          Dynamic Blogs ({blogs.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${activeTab === 'inquiries'
              ? 'border-[#1B2B48] text-[#1B2B48]'
              : 'border-transparent text-[#64748B] hover:text-[#1B2B48]'
            }`}
        >
          <Mail className="h-4 w-4" />
          Contact Inquiries ({inquiries.length})
        </button>
      </div>

      {loading ? (
        <Loader label="Loading dashboard data..." />
      ) : activeTab === 'blogs' ? (
        <div className="mt-6 space-y-4">
          {blogs.length === 0 ? (
            <div className="rounded-xl bg-white border border-dashed border-[#CBD5E1] p-10 text-center">
              <p className="text-sm text-[#5A6577]">
                No blog posts created yet. Click <strong>New Blog Post</strong> to publish
                your first article with a Cloudinary cover image.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl bg-white border border-[#E2E8F0]">
              <table className="min-w-full divide-y divide-[#E2E8F0] text-sm">
                <thead className="bg-[#FAF9F6] text-left text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                  <tr>
                    <th className="px-4 py-3.5">Article</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Updated</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {blogs.map((blog) => (
                    <tr key={blog._id} className="hover:bg-[#FAF9F6]/60">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {blog.coverImage?.url ? (
                            <img
                              src={blog.coverImage.url}
                              alt=""
                              className="h-11 w-16 rounded object-cover border border-[#E2E8F0] shrink-0"
                            />
                          ) : (
                            <div className="h-11 w-16 rounded bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[10px] text-[#64748B] shrink-0">
                              No Img
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-[#1B2B48] truncate max-w-xs">
                              {blog.title}
                            </p>
                            <p className="text-xs text-[#64748B] truncate max-w-xs">
                              {blog.author}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#5A6577] whitespace-nowrap">
                        {blog.category}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleToggleBlogStatus(blog)}
                          className={`rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer ${blog.status === 'published'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                        >
                          {blog.status === 'published' ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#64748B] whitespace-nowrap">
                        {formatDate(blog.updatedAt)}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {blog.status === 'published' && (
                            <Link
                              to={`/blog/${blog.slug}`}
                              title="View live article"
                              className="p-1.5 rounded-md text-[#5A6577] hover:text-[#1B2B48] hover:bg-[#F1F5F9]"
                            >
                              <Eye className="h-4 w-4" />
                            </Link>
                          )}
                          <Link
                            to={`/admin/blogs/edit/${blog._id}`}
                            title="Edit article"
                            className="p-1.5 rounded-md text-[#5A6577] hover:text-[#1B2B48] hover:bg-[#F1F5F9]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteBlog(blog)}
                            title="Delete article"
                            className="p-1.5 rounded-md text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {inquiries.length === 0 ? (
            <div className="rounded-xl bg-white border border-dashed border-[#CBD5E1] p-10 text-center">
              <p className="text-sm text-[#5A6577]">No contact inquiries received yet.</p>
            </div>
          ) : (
            inquiries.map((item) => (
              <div
                key={item._id}
                className="rounded-xl bg-white border border-[#E2E8F0] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48]">
                      {item.subject}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {item.name} &middot; {item.email}
                      {item.phone ? ` · ${item.phone}` : ''} &middot; {item.practiceArea}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-2.5 py-1 text-xs text-[#5A6577]">
                      Brevo: {item.emailStatus}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleInquiryStatus(item)}
                      className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer border ${item.status === 'reviewed'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-amber-50 border-amber-200 text-amber-800'
                        }`}
                    >
                      {item.status === 'reviewed' ? 'Reviewed' : 'New'}
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#2C3545] leading-relaxed whitespace-pre-line">
                  {item.message}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Submitted on {formatDate(item.createdAt)}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
