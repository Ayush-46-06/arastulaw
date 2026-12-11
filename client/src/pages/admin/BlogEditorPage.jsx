import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, ImagePlus, Save, Trash2 } from 'lucide-react';
import { api } from '../../api/client';
import RichTextEditor from '../../components/blog/RichTextEditor';
import AlertBanner from '../../components/common/AlertBanner';
import Loader from '../../components/common/Loader';
import SeoHead from '../../components/common/SeoHead';

const CATEGORIES = [
  'Corporate & IBC',
  'Intellectual Property (IPR)',
  'Arbitration',
  'Regulatory Compliance',
  'Constitutional & Civil',
  'Legal Updates',
];

export default function BlogEditorPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const coverInputRef = useRef(null);

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showSeo, setShowSeo] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [author, setAuthor] = useState('Arastu Law Editorial');
  const [tags, setTags] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');

  const [existingCover, setExistingCover] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState('');
  const [coverImageAlt, setCoverImageAlt] = useState('');
  const [removeCoverImage, setRemoveCoverImage] = useState(false);
  const [inlineImages, setInlineImages] = useState([]);

  useEffect(() => {
    if (!isEditMode) return;

    let active = true;
    async function loadBlog() {
      try {
        const { data } = await api.get(`/blogs/admin/${id}`);
        if (!active) return;
        const post = data.blog;
        setTitle(post.title || '');
        setCategory(post.category || CATEGORIES[0]);
        setAuthor(post.author || 'Arastu Law Editorial');
        setTags((post.tags || []).join(', '));
        setExcerpt(post.excerpt || '');
        setContent(post.content || '');
        setMetaTitle(post.metaTitle || '');
        setMetaDescription(post.metaDescription || '');
        setSeoKeywords((post.seoKeywords || []).join(', '));
        setExistingCover(post.coverImage || null);
        setCoverPreviewUrl(post.coverImage?.url || '');
        setCoverImageAlt(post.coverImage?.alt || '');
        setInlineImages(post.inlineImages || []);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBlog();
    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  useEffect(() => {
    return () => {
      if (coverPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(coverPreviewUrl);
      }
    };
  }, [coverPreviewUrl]);

  function handleCoverSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (coverPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(coverPreviewUrl);
    }
    setCoverFile(file);
    setCoverPreviewUrl(URL.createObjectURL(file));
    setRemoveCoverImage(false);
  }

  function handleClearCover() {
    if (coverPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(coverPreviewUrl);
    }
    setCoverFile(null);
    setCoverPreviewUrl('');
    setRemoveCoverImage(Boolean(existingCover));
    if (coverInputRef.current) coverInputRef.current.value = '';
  }

  async function handleSubmit(nextStatus) {
    if (!title.trim() || !excerpt.trim() || !content.replace(/<[^>]+>/g, '').trim()) {
      setError('Please enter a title, short excerpt, and article content.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('category', category);
      formData.append('author', author.trim() || 'Arastu Law Editorial');
      formData.append('tags', tags);
      formData.append('excerpt', excerpt.trim());
      formData.append('content', content);
      formData.append('metaTitle', metaTitle.trim());
      formData.append('metaDescription', metaDescription.trim());
      formData.append('seoKeywords', seoKeywords);
      formData.append('status', nextStatus);
      formData.append('coverImageAlt', coverImageAlt.trim() || title.trim());
      formData.append('inlineImages', JSON.stringify(inlineImages));

      if (coverFile) {
        formData.append('coverImage', coverFile);
      } else if (removeCoverImage) {
        formData.append('removeCoverImage', 'true');
      }

      if (isEditMode) {
        await api.put(`/blogs/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/blogs', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <SeoHead title="Blog Editor" noindex />
        <Loader label="Loading blog editor..." />
      </div>
    );
  }

  const previewTitle = metaTitle.trim() || title.trim() || 'Article Title Preview';
  const previewDescription =
    metaDescription.trim() ||
    excerpt.trim() ||
    'Article search snippet description preview...';

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <SeoHead
        title={isEditMode ? 'Edit Blog Article' : 'Create Blog Article'}
        noindex
      />

      <Link
        to="/admin"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A6577] hover:text-[#1B2B48] mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
            Dynamic Blog Publisher
          </p>
          <h1 className="font-serif-brand text-3xl sm:text-4xl font-semibold text-[#1B2B48] mt-1">
            {isEditMode ? 'Edit Blog Article' : 'Create New Blog Article'}
          </h1>
        </div>
      </div>

      {error && <AlertBanner type="error" message={error} className="mb-6" />}

      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
            Article Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Key Insolvency Developments Under IBC in 2026"
            className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="IBC, Corporate, NCLT"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
            Short Excerpt / Summary *
          </label>
          <textarea
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            maxLength={400}
            placeholder="A concise 1–2 sentence summary shown on blog cards..."
            className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
          />
        </div>

        {/* Cover Image Upload (Cloudinary) */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545]">
            Cover Image (Stored in Cloudinary)
          </label>

          {coverPreviewUrl ? (
            <div className="relative rounded-xl border border-[#E2E8F0] overflow-hidden bg-[#FAF9F6]">
              <img
                src={coverPreviewUrl}
                alt="Cover preview"
                className="w-full max-h-72 object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white border-t border-[#E2E8F0]">
                <input
                  type="text"
                  value={coverImageAlt}
                  onChange={(e) => setCoverImageAlt(e.target.value)}
                  placeholder="SEO Image Alt Text (e.g., IBC Corporate Restructuring India)"
                  className="flex-1 min-w-[200px] rounded-md border border-[#CBD5E1] px-3 py-1.5 text-xs text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => coverInputRef.current?.click()}
                    className="rounded-md border border-[#CBD5E1] px-3 py-1.5 text-xs font-medium text-[#1B2B48] hover:border-[#1B2B48] cursor-pointer"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={handleClearCover}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="w-full rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#FAF9F6] p-8 text-center hover:border-[#1B2B48]/60 transition-colors cursor-pointer"
            >
              <ImagePlus className="h-8 w-8 text-[#9A7B4F] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#1B2B48]">
                Click to upload a blog cover image
              </p>
              <p className="text-xs text-[#64748B] mt-1">
                JPEG, PNG, or WebP up to 5 MB (uploaded to Cloudinary)
              </p>
            </button>
          )}

          <input
            ref={coverInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleCoverSelect}
            className="hidden"
          />
        </div>

        {/* Rich Text Editor */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
            Article Body *
          </label>
          <RichTextEditor
            value={content}
            onChange={setContent}
            onInlineImageUploaded={(img) =>
              setInlineImages((prev) => [...prev, img])
            }
            onUploadError={(msg) => setError(msg)}
          />
        </div>

        {/* Collapsible SEO Settings */}
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowSeo((prev) => !prev)}
            className="w-full flex items-center justify-between px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-[#1B2B48] hover:bg-[#F1F5F9]/70 transition-colors cursor-pointer"
          >
            <span>SEO Metadata &amp; Search Preview (Optional)</span>
            {showSeo ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showSeo && (
            <div className="border-t border-[#E2E8F0] bg-white p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                    <span>Meta Title</span>
                    <span className="font-normal text-[#64748B]">
                      {(metaTitle || title).length}/60 recommended
                    </span>
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    placeholder="Defaults to article title"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                    Focus SEO Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    value={seoKeywords}
                    onChange={(e) => setSeoKeywords(e.target.value)}
                    placeholder="IBC Insolvency India, Corporate Restructuring Delhi"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
                  <span>Meta Description</span>
                  <span className="font-normal text-[#64748B]">
                    {(metaDescription || excerpt).length}/160 recommended
                  </span>
                </label>
                <textarea
                  rows={2}
                  maxLength={260}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Defaults to short excerpt"
                  className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
                />
              </div>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  Search Result Preview
                </p>
                <p className="text-base font-medium text-[#1A0DAB] line-clamp-1">
                  {previewTitle} | Arastu Law
                </p>
                <p className="text-xs text-[#006621]">arastulaw.com/blog/...</p>
                <p className="text-xs text-[#545454] mt-1 line-clamp-2">
                  {previewDescription}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSubmit('draft')}
            className="rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#1B2B48] hover:border-[#1B2B48] disabled:opacity-60 cursor-pointer"
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSubmit('published')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B2B48] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#121E33] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : isEditMode ? 'Update & Publish' : 'Publish Article'}
          </button>
        </div>
      </div>
    </div>
  );
}
