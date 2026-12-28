import { useEffect, useRef, useState } from 'react';
import { Check, Facebook, Instagram, Link2, MessageCircle } from 'lucide-react';

const buttonClass =
  'group inline-flex items-center justify-center gap-2 border border-charcoal/15 bg-white px-5 py-3 font-lato text-xs uppercase tracking-widest text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-charcoal hover:bg-charcoal hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/40';

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [notice, setNotice] = useState('');
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (message: string) => {
    setNotice(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNotice(''), 3500);
  };

  const copyLink = async (message: string) => {
    try {
      await navigator.clipboard.writeText(url);
      flash(message);
    } catch {
      flash('Could not copy automatically. Copy the link from your address bar.');
    }
  };

  const shareInstagram = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }
    copyLink('Link copied. Paste it into your Instagram story, bio or message.');
  };

  const encodedUrl = encodeURIComponent(url);
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 md:mt-20" aria-labelledby="share-heading">
      <div className="border-t border-charcoal/10 pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 id="share-heading" className="font-montserrat text-sm font-normal uppercase tracking-[0.2em] text-charcoal mb-1">
            Share this article
          </h2>
          <p className="font-lato text-sm text-charcoal/60 mb-0">Know someone looking at the Dominican Republic? Send it their way.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
            aria-label="Share on Facebook"
          >
            <Facebook className="w-4 h-4" />
            Facebook
          </a>
          <button type="button" onClick={shareInstagram} className={buttonClass} aria-label="Share on Instagram">
            <Instagram className="w-4 h-4" />
            Instagram
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
            aria-label="Share on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => copyLink('Link copied to your clipboard.')}
            className={`${buttonClass} px-3`}
            aria-label="Copy link"
            title="Copy link"
          >
            {notice ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <p role="status" aria-live="polite" className={`font-lato text-sm text-charcoal/70 mt-4 transition-opacity duration-300 ${notice ? 'opacity-100' : 'opacity-0'}`}>
        {notice || '\u00a0'}
      </p>
    </section>
  );
}
