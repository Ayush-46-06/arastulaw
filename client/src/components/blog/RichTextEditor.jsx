import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
} from 'lucide-react';
import { api } from '../../api/client';

function ToolbarButton({ active, onClick, title, disabled, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-2 rounded-md text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 ${
        active
          ? 'bg-[#1B2B48] text-white'
          : 'text-[#2C3545] hover:bg-[#F1F5F9]'
      }`}
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({
  value,
  onChange,
  onInlineImageUploaded,
  onUploadError,
}) {
  const fileInputRef = useRef(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      ImageExtension.configure({
        HTMLAttributes: {
          class: 'rounded-lg border border-[#E2E8F0] my-5',
        },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-[#1B2B48] underline underline-offset-2',
        },
      }),
      Placeholder.configure({
        placeholder:
          'Write your legal article, analysis, case breakdown, or statutory update here...',
      }),
    ],
    content: value || '',
    onUpdate({ editor: instance }) {
      onChange(instance.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== undefined && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', false);
    }
  }, [value, editor]);

  if (!editor) return null;

  function handleSetLink() {
    const previousUrl = editor.getAttributes('link').href || '';
    const url = window.prompt('Enter URL (include https://):', previousUrl);
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  }

  async function handleInlineImageChange(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const { data } = await api.post('/blogs/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      editor
        .chain()
        .focus()
        .setImage({ src: data.image.url, alt: file.name.replace(/\.[^.]+$/, '') })
        .run();

      if (onInlineImageUploaded) {
        onInlineImageUploaded(data.image);
      }
    } catch (err) {
      if (onUploadError) {
        onUploadError(err.message);
      }
    } finally {
      setUploadingImage(false);
    }
  }

  return (
    <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E2E8F0] bg-[#FAF9F6] px-3 py-2">
        <ToolbarButton
          title="Bold"
          active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Italic"
          active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Heading 2"
          active={editor.isActive('heading', { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Heading 3"
          active={editor.isActive('heading', { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Bullet List"
          active={editor.isActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Numbered List"
          active={editor.isActive('orderedList')}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Blockquote"
          active={editor.isActive('blockquote')}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Add Link"
          active={editor.isActive('link')}
          onClick={handleSetLink}
        >
          <LinkIcon className="h-4 w-4" />
        </ToolbarButton>

        <div className="h-5 w-px bg-[#E2E8F0] mx-1" />

        <ToolbarButton
          title="Upload Inline Image to Cloudinary"
          disabled={uploadingImage}
          onClick={() => fileInputRef.current?.click()}
        >
          <span className="inline-flex items-center gap-1.5">
            <ImagePlus className="h-4 w-4 text-[#9A7B4F]" />
            <span>{uploadingImage ? 'Uploading...' : 'Insert Image'}</span>
          </span>
        </ToolbarButton>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleInlineImageChange}
          className="hidden"
        />

        <div className="ml-auto flex items-center gap-1">
          <ToolbarButton
            title="Undo"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            <Undo2 className="h-4 w-4" />
          </ToolbarButton>
          <ToolbarButton
            title="Redo"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            <Redo2 className="h-4 w-4" />
          </ToolbarButton>
        </div>
      </div>

      <div className="prose prose-slate max-w-none p-5">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
