import mongoose from 'mongoose';

export const BLOG_CATEGORIES = [
  'Corporate & IBC',
  'Intellectual Property (IPR)',
  'Arbitration',
  'Regulatory Compliance',
  'Constitutional & Civil',
  'Legal Updates',
];

const cloudinaryImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true,
      maxlength: [180, 'Title cannot exceed 180 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      trim: true,
      maxlength: [400, 'Excerpt cannot exceed 400 characters'],
    },
    content: {
      type: String,
      required: [true, 'Blog content is required'],
    },
    coverImage: {
      type: cloudinaryImageSchema,
      default: null,
    },
    inlineImages: {
      type: [cloudinaryImageSchema],
      default: [],
    },
    category: {
      type: String,
      enum: BLOG_CATEGORIES,
      default: 'Legal Updates',
    },
    tags: {
      type: [String],
      default: [],
    },
    metaTitle: {
      type: String,
      trim: true,
      maxlength: [100, 'Meta title cannot exceed 100 characters'],
      default: '',
    },
    metaDescription: {
      type: String,
      trim: true,
      maxlength: [260, 'Meta description cannot exceed 260 characters'],
      default: '',
    },
    seoKeywords: {
      type: [String],
      default: [],
    },
    author: {
      type: String,
      default: 'Arastu Law Editorial',
      trim: true,
      maxlength: 100,
    },
    readTimeMinutes: {
      type: Number,
      default: 3,
      min: 1,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

blogSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text' });
blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ category: 1, status: 1 });

export const Blog = mongoose.model('Blog', blogSchema);
