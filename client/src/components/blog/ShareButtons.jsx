import { useState } from 'react';
import { Check, Copy, Mail, Share2 } from 'lucide-react';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-[#25D366]" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.1-1.52A9.9 9.9 0 1 0 12.04 2m5.79 14.07c-.24.68-1.42 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12a17.4 17.4 0 0 1-1.72-.63c-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.27-.3.6-.38.8-.38h.57c.18 0 .43-.07.67.51.25.6.84 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.11 1.34 2.41 1.49.3.15.48.12.66-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.34.08.13.08.73-.17 1.41Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-[#0A66C2]" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-[#1B2B48]" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-[#1877F2]" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  );
}

export default function ShareButtons({
  title,
  url,
  compact = false,
}) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    url || (typeof window !== 'undefined' ? window.location.href : '');
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title || 'Arastu Law Legal Insight');
  const whatsappText = encodeURIComponent(`${title || 'Arastu Law'}  ${shareUrl}`);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleNativeShare() {
    if (!navigator.share) return;
    try {
      await navigator.share({ title, url: shareUrl });
    } catch {
      // User cancelled share sheet
    }
  }

  const iconButtonClass = compact
    ? 'inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white hover:border-[#1B2B48] hover:-translate-y-0.5 transition-all cursor-pointer shadow-2xs'
    : 'inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FAF9F6] hover:border-[#1B2B48] hover:bg-white hover:-translate-y-0.5 transition-all cursor-pointer shadow-2xs';

  const socialTargets = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${whatsappText}`,
      icon: <WhatsAppIcon />,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <LinkedInIcon />,
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <FacebookIcon />,
    },
    {
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: <XIcon />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Link copied' : 'Copy article link'}
        title={copied ? 'Link copied' : 'Copy link'}
        className={`${iconButtonClass} ${copied ? 'border-emerald-300 bg-emerald-50' : ''}`}
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-700" />
        ) : (
          <Copy className="h-4 w-4 text-[#9A7B4F]" />
        )}
      </button>

      {socialTargets.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${item.label}`}
          title={`Share on ${item.label}`}
          className={iconButtonClass}
        >
          {item.icon}
        </a>
      ))}

      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`Read this article from Arastu Law:\n${shareUrl}`)}`}
        aria-label="Share via Email"
        title="Share via Email"
        className={iconButtonClass}
      >
        <Mail className="h-4 w-4 text-[#9A7B4F]" />
      </a>

      {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
        <button
          type="button"
          onClick={handleNativeShare}
          aria-label="More share options"
          title="More share options"
          className={iconButtonClass}
        >
          <Share2 className="h-4 w-4 text-[#9A7B4F]" />
        </button>
      )}

      {copied && (
        <span className="text-xs font-medium text-emerald-800 ml-1">Copied!</span>
      )}
    </div>
  );
}
