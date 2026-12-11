import mongoose from 'mongoose';

const contactInquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: 30,
    },
    practiceArea: {
      type: String,
      trim: true,
      default: 'General Inquiry',
      maxlength: 100,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      maxlength: 200,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: 4000,
    },
    emailStatus: {
      type: String,
      enum: ['sent', 'failed', 'skipped'],
      default: 'skipped',
    },
    emailError: {
      type: String,
      default: '',
    },
    brevoMessageId: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['new', 'reviewed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

contactInquirySchema.index({ createdAt: -1 });

export const ContactInquiry = mongoose.model('ContactInquiry', contactInquirySchema);
