import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { WhatsAppIcon, CheckIcon, CalendarIcon, MapPinIcon } from "../components/icons";
import { submitBooking } from "../api/resources";

const eventTypes = [
  { value: "CLUB", label: "Club Night" },
  { value: "FESTIVAL", label: "Festival" },
  { value: "PRIVATE", label: "Private Party" },
  { value: "CORPORATE", label: "Corporate Event" },
  { value: "WEDDING", label: "Wedding" },
  { value: "OTHER", label: "Other" },
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: eventTypes[0].value,
    eventDate: "",
    city: "",
    budget: "",
    details: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitBooking({
        name: form.name,
        email: form.email,
        phone: form.phone,
        event_type: form.eventType,
        event_date: form.eventDate || null,
        city: form.city,
        budget: form.budget,
        details: form.details,
      });
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  const whatsappHref = `https://wa.me/910000000000?text=${encodeURIComponent(
    `Hi DJ Chemboi! I'd like to book you for a ${form.eventType} on ${form.eventDate || "[date]"} in ${form.city || "[city]"}.`
  )}`;

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />
      <SectionHeading eyebrow="Book The Artist" title="Booking & Enquiries" />

      <div className="grid lg:grid-cols-3 gap-10">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="lg:col-span-2 glass glow-border rounded-2xl p-6 md:p-10 space-y-6"
        >
          {status === "sent" ? (
            <div className="flex flex-col items-center text-center gap-4 py-16">
              <div className="w-14 h-14 rounded-full bg-cyan-300/10 border border-cyan-300/40 flex items-center justify-center">
                <CheckIcon className="w-6 h-6 text-cyan-300" />
              </div>
              <h3 className="font-display text-2xl text-bone">Enquiry Sent</h3>
              <p className="text-white/50 max-w-sm">
                Thanks for reaching out — the booking team will get back to you within 48 hours. For urgent dates, hit WhatsApp below.
              </p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
                <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Event Type</span>
                  <select
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    className="bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone [&>option]:bg-panel"
                  >
                    {eventTypes.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </label>
                <Field label="Event Date" type="date" name="eventDate" value={form.eventDate} onChange={handleChange} required />
                <Field label="City / Venue" name="city" value={form.city} onChange={handleChange} required />
                <Field label="Budget (₹)" name="budget" value={form.budget} onChange={handleChange} className="sm:col-span-2" />
              </div>
              <label className="block">
                <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Event Details</span>
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Crowd size, set duration, stage setup, anything else..."
                  className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25 resize-none"
                />
              </label>
              <div className="flex flex-col sm:flex-row gap-4">
                <button type="submit" disabled={status === "sending"} className="btn-primary cursor-hover disabled:opacity-50">
                  {status === "sending" ? "Sending..." : "Send Booking Request"}
                </button>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost cursor-hover inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" /> Enquire on WhatsApp
                </a>
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
            </>
          )}
        </motion.form>

        <div className="flex flex-col gap-6">
          <div className="glass glow-border rounded-2xl p-6">
            <p className="eyebrow mb-4">Booking Info</p>
            <div className="flex items-start gap-3 mb-4 text-white/60 text-sm">
              <CalendarIcon className="w-4 h-4 text-cyan-300 mt-0.5" />
              <span>Lead time of 4-6 weeks recommended for festival slots.</span>
            </div>
            <div className="flex items-start gap-3 text-white/60 text-sm">
              <MapPinIcon className="w-4 h-4 text-cyan-300 mt-0.5" />
              <span>Available for club nights, festivals, private & corporate events worldwide.</span>
            </div>
          </div>
          <div className="glass glow-border rounded-2xl p-6">
            <p className="eyebrow mb-4">Genres</p>
            <p className="text-white/60 text-sm leading-relaxed">
              Psytrance · Hi-Tech · Techno · EDM · Melodic Techno
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">{label}</span>
      <input
        {...props}
        className="bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25 transition-colors"
      />
    </label>
  );
}
