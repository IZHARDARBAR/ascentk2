import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { expeditionsData } from '../data/treksData';
import { useTreks } from '../context/TreksContext';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { treks, addInquiry } = useTreks();

  const interestedOptions = useMemo(() => {
    const trekNames = treks.map((t) => t.name);
    const expNames = expeditionsData.map((e) => e.name.split(' (')[0]);
    return [...new Set([...trekNames, ...expNames]), "I'm not sure yet — help me choose"];
  }, [treks]);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    interestedIn: interestedOptions[0] || "I'm not sure yet — help me choose",
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [validatedData, setValidatedData] = useState(null);

  useEffect(() => {
    document.title = 'Contact & Plan Your Trek | AscentK2 Treks';
  }, []);

  useEffect(() => {
    const paramInterest = searchParams.get('interest');
    const paramPackage = searchParams.get('package');
    if (paramInterest) {
      const matched = interestedOptions.find((opt) =>
        opt.toLowerCase().includes(paramInterest.toLowerCase())
      );
      setForm((prev) => ({
        ...prev,
        interestedIn: matched || interestedOptions[interestedOptions.length - 1],
        message: paramPackage
          ? `Hello AscentK2 team, I am interested in ${paramPackage} for ${paramInterest}.`
          : prev.message,
      }));
    }
  }, [searchParams, interestedOptions]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Phone or WhatsApp number is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);
      await addInquiry(form);
      setValidatedData({ ...form });
    } catch (err) {
      setSubmitError('Could not save inquiry. Please try WhatsApp or Email below.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppLink = (data) => {
    const text = encodeURIComponent(
      `Hello AscentK2 Treks! My name is ${data.fullName}. I am interested in ${data.interestedIn}. ${data.message}`
    );
    return `https://wa.me/923555550192?text=${text}`;
  };

  return (
    <div className="bg-[#FAF6EE] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D96846]">
            Direct Dispatch · Gilgit-Baltistan
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#131E18] mt-3">
            Let&apos;s Start Planning Your Adventure
          </h1>
          <p className="mt-3 text-base text-[#131E18]/75">
            Tell us what you&apos;re looking for. Our team will respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-white border border-[#E4DCCB] rounded-xl p-8 sm:p-10 shadow-sm">
            {validatedData ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3 text-[#1B3B2B]">
                  <CheckCircle2 className="w-7 h-7 text-[#1B3B2B] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">
                      Inquiry Received!
                    </h2>
                    <p className="text-sm text-[#131E18]/75 mt-1">
                      Thank you, {validatedData.fullName}. Our Gilgit operations desk has received
                      your inquiry and will reply within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF6EE] border border-[#E4DCCB] rounded-lg p-5 text-sm space-y-2">
                  <p><strong>Expedition:</strong> {validatedData.interestedIn}</p>
                  <p><strong>Email:</strong> {validatedData.email}</p>
                  <p><strong>Phone/WhatsApp:</strong> {validatedData.phone}</p>
                  <p><strong>Message:</strong> {validatedData.message}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppLink(validatedData)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#D96846] text-[#131E18] font-semibold px-6 py-3 rounded-full text-sm hover:bg-[#E57D5D] transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Need Faster Reply? Chat on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setValidatedData(null);
                      setForm({ ...form, message: '' });
                    }}
                    className="text-sm font-medium text-[#131E18]/70 underline px-3"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#131E18] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Liam Carter"
                      className={`w-full px-4 py-3 rounded-lg border text-sm bg-[#FAF6EE]/50 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] ${
                        errors.fullName ? 'border-red-500' : 'border-[#E4DCCB]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#131E18] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-lg border text-sm bg-[#FAF6EE]/50 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] ${
                        errors.email ? 'border-red-500' : 'border-[#E4DCCB]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#131E18] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 7700 900077"
                      className={`w-full px-4 py-3 rounded-lg border text-sm bg-[#FAF6EE]/50 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] ${
                        errors.phone ? 'border-red-500' : 'border-[#E4DCCB]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#131E18] mb-2">
                      Interested In
                    </label>
                    <select
                      value={form.interestedIn}
                      onChange={(e) => setForm({ ...form, interestedIn: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#E4DCCB] text-sm bg-[#FAF6EE]/50 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
                    >
                      {interestedOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#131E18] mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your preferred travel dates, group size, and trekking experience..."
                    className={`w-full px-4 py-3 rounded-lg border text-sm bg-[#FAF6EE]/50 focus:outline-none focus:ring-2 focus:ring-[#1B3B2B] ${
                      errors.message ? 'border-red-500' : 'border-[#E4DCCB]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="text-xs text-red-600 font-medium">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-[#1B3B2B] hover:bg-[#131E18] disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-full transition shadow-md"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-4 h-4 text-[#D96846]" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1B3B2B] text-white rounded-xl p-8 space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#D96846]">
                Gilgit Operations Headquarters
              </h2>

              <ul className="space-y-5 text-sm text-white/85">
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D96846] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Office</div>
                    <div>Main Bazaar, Gilgit, Gilgit-Baltistan, Pakistan.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D96846] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Phone</div>
                    <div>+92-355-5550192</div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#D96846] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">WhatsApp</div>
                    <a
                      href="https://wa.me/923555550192"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#D96846] hover:underline"
                    >
                      +92-355-5550192 (Chat on WhatsApp)
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#D96846] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Email</div>
                    <a href="mailto:info@ascentk2treks.com" className="hover:text-[#D96846] transition">
                      info@ascentk2treks.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D96846] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Hours</div>
                    <div>Mon–Sat, 9 AM – 6 PM (PKT)</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E4DCCB] rounded-xl overflow-hidden shadow-sm">
              <div className="px-5 py-3 border-b border-[#E4DCCB] flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1B3B2B]">
                  Gilgit Base Location
                </span>
                <span className="text-[11px] text-[#131E18]/55">35.9208° N, 74.3080° E</span>
              </div>
              <iframe
                title="Main Bazaar Gilgit Map"
                src="https://maps.google.com/maps?q=Gilgit,%20Gilgit-Baltistan,%20Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}