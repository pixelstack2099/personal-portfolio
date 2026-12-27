import { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, CheckCircle2, Info } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch"
        description="Have an internship role, project inquiry, or just want to say hello? Send a note below or email directly."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Direct Info */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 dark:border-[#302e29] dark:bg-[#21201d]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Mail className="h-4.5 w-4.5 text-[#4a6b5d] dark:text-[#90ad9f]" />
                <h3 className="mt-3 font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
                  Email
                </h3>
                <p className="mt-1 break-all text-sm text-[#676258] dark:text-[#a19c91]">
                  {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#cfc6b7] px-3 py-1 text-xs font-medium text-[#47433c] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:text-[#dde6df] dark:hover:border-[#90ad9f]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#4a6b5d] dark:text-[#90ad9f]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 dark:border-[#302e29] dark:bg-[#21201d]">
            <MapPin className="h-4.5 w-4.5 text-[#4a6b5d] dark:text-[#90ad9f]" />
            <h3 className="mt-3 font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
              Location
            </h3>
            <p className="mt-1 text-sm text-[#676258] dark:text-[#a19c91]">
              {PROFILE.location} · Open to remote &amp; on-site
            </p>
          </div>

          <div className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 dark:border-[#302e29] dark:bg-[#21201d]">
            <h3 className="font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
              Elsewhere
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b7] px-4 py-2 text-xs font-medium text-[#47433c] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:text-[#dde6df] dark:hover:border-[#90ad9f]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b7] px-4 py-2 text-xs font-medium text-[#47433c] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:text-[#dde6df] dark:hover:border-[#90ad9f]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 sm:p-8 lg:col-span-7 dark:border-[#302e29] dark:bg-[#21201d]">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7e1] text-[#4a6b5d] dark:bg-[#223029] dark:text-[#90ad9f]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
                Thank you for writing.
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#676258] dark:text-[#a19c91]">
                Your message passed validation. Connect this form to Formspree, EmailJS, or an
                Express API to receive live submissions.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 cursor-pointer rounded-full bg-[#3f5349] px-5 py-2.5 text-sm font-medium text-[#f5f1e9] hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614]"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#676258] dark:text-[#a19c91]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#cfc6b7] bg-[#ebe5da] px-3.5 py-2.5 text-sm text-[#35332e] outline-none transition-colors focus:border-[#4a6b5d] focus:bg-[#f5f1e9] dark:border-[#302e29] dark:bg-[#141412] dark:text-[#ddd8cd] dark:focus:border-[#90ad9f]"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-[#9b3d2b] dark:text-[#e29584]">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#676258] dark:text-[#a19c91]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#cfc6b7] bg-[#ebe5da] px-3.5 py-2.5 text-sm text-[#35332e] outline-none transition-colors focus:border-[#4a6b5d] focus:bg-[#f5f1e9] dark:border-[#302e29] dark:bg-[#141412] dark:text-[#ddd8cd] dark:focus:border-[#90ad9f]"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-[#9b3d2b] dark:text-[#e29584]">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#676258] dark:text-[#a19c91]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship role or project inquiry"
                  className="w-full rounded-xl border border-[#cfc6b7] bg-[#ebe5da] px-3.5 py-2.5 text-sm text-[#35332e] outline-none transition-colors focus:border-[#4a6b5d] focus:bg-[#f5f1e9] dark:border-[#302e29] dark:bg-[#141412] dark:text-[#ddd8cd] dark:focus:border-[#90ad9f]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#676258] dark:text-[#a19c91]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write a brief note..."
                  className="w-full resize-y rounded-xl border border-[#cfc6b7] bg-[#ebe5da] px-3.5 py-2.5 text-sm text-[#35332e] outline-none transition-colors focus:border-[#4a6b5d] focus:bg-[#f5f1e9] dark:border-[#302e29] dark:bg-[#141412] dark:text-[#ddd8cd] dark:focus:border-[#90ad9f]"
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-[#9b3d2b] dark:text-[#e29584]">{errors.message}</p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="inline-flex items-center gap-1.5 text-xs text-[#6f695f] dark:text-[#8f8a7f]">
                  <Info className="h-3.5 w-3.5 shrink-0" />
                  Client-side demo form (wire to EmailJS or Formspree to send live).
                </p>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#3f5349] px-6 py-2.5 text-sm font-medium text-[#f5f1e9] transition-colors hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614] dark:hover:bg-[#90ad9f]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
