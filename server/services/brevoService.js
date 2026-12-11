const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

export function isBrevoConfigured() {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

  return Boolean(
    apiKey &&
    senderEmail &&
    receiverEmail &&
    apiKey !== 'your_brevo_v3_api_key'
  );
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripLineBreaks(value = '') {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

async function postBrevoEmail(payload) {
  const response = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': process.env.BREVO_API_KEY,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Brevo API error (${response.status})`);
  }

  return data;
}

/**
 * Send inquiry notification to the firm and optional acknowledgment to the sender via Brevo.
 */
export async function sendContactEmails(inquiry) {
  if (!isBrevoConfigured()) {
    return {
      status: 'skipped',
      messageId: '',
      error: 'Brevo API credentials are not configured yet.',
    };
  }

  const sender = {
    name: process.env.BREVO_SENDER_NAME || 'Arastu Law',
    email: process.env.BREVO_SENDER_EMAIL,
  };
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

  const cleanSubject = stripLineBreaks(inquiry.subject);
  const cleanName = stripLineBreaks(inquiry.name);
  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone || 'Not provided');
  const safePracticeArea = escapeHtml(inquiry.practiceArea || 'General Inquiry');
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(inquiry.message).replace(/\n/g, '<br/>');

  try {
    const firmResult = await postBrevoEmail({
      sender,
      to: [{ email: receiverEmail, name: 'Arastu Law Desk' }],
      replyTo: { email: inquiry.email, name: cleanName },
      subject: `[Arastu Law Inquiry] ${cleanSubject}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; color: #1B2B48; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 6px; overflow: hidden;">
          <div style="background: #1B2B48; color: #FFFFFF; padding: 20px 24px;">
            <h2 style="margin: 0; font-family: Georgia, serif;">Arastu Law  New Contact Inquiry</h2>
          </div>
          <div style="padding: 24px; background: #FFFFFF;">
            <p style="margin-top: 0;"><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Practice Area:</strong> ${safePracticeArea}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p style="line-height: 1.6; color: #2C3545;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    if (process.env.BREVO_SEND_AUTO_REPLY === 'true') {
      await postBrevoEmail({
        sender,
        to: [{ email: inquiry.email, name: inquiry.name }],
        subject: `We received your inquiry  Arastu Law`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; color: #2C3545; max-width: 600px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 6px; padding: 24px;">
            <h2 style="font-family: Georgia, serif; color: #1B2B48; margin-top: 0;">Arastu Law</h2>
            <p>Dear ${safeName},</p>
            <p>Thank you for writing to Arastu Law regarding <strong>${safeSubject}</strong>. We have received your message and our team will respond shortly.</p>
            <p style="font-size: 12px; color: #64748B; margin-top: 24px; border-top: 1px solid #E2E8F0; padding-top: 12px;">
              Disclaimer: This automated acknowledgment is for informational convenience only and does not constitute legal advice or establish an attorney-client relationship.
            </p>
          </div>
        `,
      }).catch((err) => {
        console.warn('Brevo auto-reply warning:', err.message);
      });
    }

    return {
      status: 'sent',
      messageId: firmResult.messageId || '',
      error: '',
    };
  } catch (err) {
    console.error('Brevo email error:', err.message);
    return {
      status: 'failed',
      messageId: '',
      error: err.message,
    };
  }
}
