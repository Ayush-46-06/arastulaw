import { ContactInquiry } from '../models/ContactInquiry.js';
import { AppError, asyncHandler } from '../middleware/errorMiddleware.js';
import { sendContactEmails } from '../services/brevoService.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContactInquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, practiceArea, subject, message, website } = req.body;

  // Honeypot anti-spam trap: silently succeed if automated bots fill hidden field
  if (website && String(website).trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Thank you for contacting Arastu Law.',
      inquiry: { emailStatus: 'skipped' },
    });
  }

  if (!name || !email || !subject || !message) {
    throw new AppError('Name, email, subject, and message are required.', 400);
  }

  const normalizedName = String(name).trim();
  const normalizedEmail = String(email).trim().toLowerCase();
  const normalizedSubject = String(subject).trim();
  const normalizedMessage = String(message).trim();

  if (normalizedName.length < 2 || normalizedName.length > 120) {
    throw new AppError('Name must be between 2 and 120 characters.', 400);
  }
  if (!EMAIL_PATTERN.test(normalizedEmail) || normalizedEmail.length > 160) {
    throw new AppError('Please enter a valid email address.', 400);
  }
  if (normalizedSubject.length < 3 || normalizedSubject.length > 200) {
    throw new AppError('Subject must be between 3 and 200 characters.', 400);
  }
  if (normalizedMessage.length < 10 || normalizedMessage.length > 4000) {
    throw new AppError('Message must be between 10 and 4000 characters.', 400);
  }

  const inquiry = await ContactInquiry.create({
    name: normalizedName,
    email: normalizedEmail,
    phone: phone ? String(phone).trim().slice(0, 30) : '',
    practiceArea: practiceArea ? String(practiceArea).trim().slice(0, 100) : 'General Inquiry',
    subject: normalizedSubject,
    message: normalizedMessage,
  });

  const emailResult = await sendContactEmails(inquiry);
  inquiry.emailStatus = emailResult.status;
  inquiry.brevoMessageId = emailResult.messageId;
  inquiry.emailError = emailResult.error || '';
  await inquiry.save();

  const confirmationMessage =
    emailResult.status === 'sent'
      ? 'Thank you for contacting Arastu Law. Your inquiry has been emailed to our team.'
      : 'Thank you. Your inquiry has been recorded in our system.';

  res.status(201).json({
    success: true,
    message: confirmationMessage,
    inquiry: {
      id: inquiry._id,
      emailStatus: inquiry.emailStatus,
      createdAt: inquiry.createdAt,
    },
  });
});

export const listContactInquiries = asyncHandler(async (_req, res) => {
  const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, inquiries });
});

export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const inquiry = await ContactInquiry.findById(req.params.id);
  if (!inquiry) {
    throw new AppError('Inquiry not found.', 404);
  }

  inquiry.status = inquiry.status === 'new' ? 'reviewed' : 'new';
  await inquiry.save();
  res.json({ success: true, inquiry });
});
