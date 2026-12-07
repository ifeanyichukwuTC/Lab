import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { CONTACT_SECTION, PERSONAL_IDENTITY } from '../data';
import { ContactFormData } from '../types';
import SocialIcons from './SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (isSuccess) setIsSuccess(false);
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    setError(null);
    setIsSuccess(false);

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedSubject) {
      setError('Subject is required.');
      return;
    }
    if (!trimmedMessage) {
      setError('Message is required.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Unable to process your request right now (HTTP ${response.status}).`);
      }

      const data: { success?: boolean; error?: string } = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.error || 'Unable to send your message right now.');
      }

      setIsSuccess(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err: unknown) {
      setIsSuccess(false);
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#12110E]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Editorial Contact Invitation & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">
              {CONTACT_SECTION.number}
            </span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{CONTACT_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Let&apos;s <span className="italic text-[#D4AF70]">Connect.</span>
          </h2>

          <p className="text-[15px] sm:text-[17px] text-[#A9A195] leading-[1.8] max-w-md">
            {CONTACT_SECTION.supporting}
          </p>

          <div className="pt-2 space-y-6">
            <div className="border-t border-[#30271B] pt-5 space-y-4">
              <div className="space-y-1.5">
                <span className="block text-[11px] font-medium tracking-[0.22em] text-[#B58A45] uppercase">
                  Direct Email
                </span>
                <a
                  href={`mailto:${PERSONAL_IDENTITY.contactEmail}`}
                  className="font-display text-2xl sm:text-[1.75rem] text-[#E8D4AA] hover:text-[#D4AF70] transition-colors inline-block break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
                >
                  {PERSONAL_IDENTITY.contactEmail}
                </a>
              </div>

              <a
                href={`mailto:${PERSONAL_IDENTITY.contactEmail}`}
                className="min-h-[48px] px-7 py-3 bg-[#D4AF70] hover:bg-[#E8D4AA] text-[#080807] text-xs font-semibold tracking-[0.14em] uppercase rounded-[2px] inline-flex items-center justify-center gap-2.5 transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4AA]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send an Email</span>
              </a>
            </div>

            <div className="border-t border-[#30271B] pt-5 space-y-3">
              <span className="block text-[11px] font-medium tracking-[0.22em] text-[#B58A45] uppercase">
                Connect & Direct Line
              </span>
              <SocialIcons showPhoneNumber />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Direct Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-[#191713] border border-[#30271B] rounded-[2px] p-6 sm:p-9 lg:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#C0B7A8]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    className="w-full min-h-[46px] bg-[#080807] border border-[#30271B] focus:border-[#D4AF70] text-[#F3EBDD] placeholder:text-[#777168] rounded-[2px] px-4 py-2.5 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#C0B7A8]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[46px] bg-[#080807] border border-[#30271B] focus:border-[#D4AF70] text-[#F3EBDD] placeholder:text-[#777168] rounded-[2px] px-4 py-2.5 text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#C0B7A8]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="What would you like to discuss?"
                  className="w-full min-h-[46px] bg-[#080807] border border-[#30271B] focus:border-[#D4AF70] text-[#F3EBDD] placeholder:text-[#777168] rounded-[2px] px-4 py-2.5 text-sm focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#C0B7A8]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Write your message..."
                  className="w-full bg-[#080807] border border-[#30271B] focus:border-[#D4AF70] text-[#F3EBDD] placeholder:text-[#777168] rounded-[2px] px-4 py-3 text-sm focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-[2px] bg-red-950/35 border border-red-500/40 text-red-200 text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-red-300 block mb-0.5">
                      Unable to send message
                    </span>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              {isSuccess && (
                <div
                  role="status"
                  className="p-3.5 rounded-[2px] bg-[#D4AF70]/10 border border-[#D4AF70]/45 text-[#F3EBDD] text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF70] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block mb-0.5">Message sent</span>
                    <span className="text-[#C0B7A8]">
                      Thank you! Your message has been sent successfully.
                    </span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-[2px] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] ${
                  isLoading
                    ? 'bg-[#12110E] text-[#777168] border border-[#30271B] cursor-not-allowed'
                    : 'bg-transparent hover:bg-[#D4AF70] text-[#E8D4AA] hover:text-[#080807] border border-[#D4AF70]/70 hover:border-[#D4AF70] cursor-pointer'
                }`}
              >
                {isLoading ? (
                  <>
                    <span>Sending...</span>
                    <span className="w-4 h-4 border-2 border-[#D4AF70] border-t-transparent rounded-full animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
