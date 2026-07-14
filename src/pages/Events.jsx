import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { fetchEvents } from "../api/resources";
import { CalendarIcon, MapPinIcon, TicketIcon } from "../components/icons";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop";

const statusLabel = {
  AVAILABLE: "Tickets Available",
  SELLING_FAST: "Selling Fast",
  SOLD_OUT: "Sold Out",
};
const statusColor = {
  AVAILABLE: "text-emerald-400 border-emerald-400/40",
  SELLING_FAST: "text-amber-400 border-amber-400/40",
  SOLD_OUT: "text-red-400 border-red-400/40",
};

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEvents()
      .then(setEvents)
      .catch(() => setError("Couldn't load events. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />
      <SectionHeading eyebrow="On Tour" title="Upcoming Shows" />

      {loading ? (
        <div className="flex flex-col gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl h-48 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <p className="text-red-400/80 font-mono text-sm py-20 text-center">{error}</p>
      ) : events.length === 0 ? (
        <p className="text-white/50 text-center py-20">No shows announced yet — check back soon.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {events.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass glow-border rounded-2xl overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-64 h-48 sm:h-auto overflow-hidden">
                <img src={e.image || FALLBACK_IMAGE} alt={e.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
                <div>
                  <p className="eyebrow !text-[0.6rem] mb-2">{e.genre}</p>
                  <h3 className="font-display text-xl md:text-2xl text-bone mb-3">{e.title}</h3>
                  <div className="flex flex-wrap gap-4 text-white/50 text-sm">
                    <span className="flex items-center gap-2"><CalendarIcon className="w-4 h-4 text-cyan-300" />
                      {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <span className="flex items-center gap-2"><MapPinIcon className="w-4 h-4 text-cyan-300" />{e.venue}, {e.city}</span>
                  </div>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-3">
                  <span className={`font-mono text-[0.65rem] tracking-widest uppercase px-3 py-1.5 rounded-full border ${statusColor[e.status]}`}>
                    {statusLabel[e.status]}
                  </span>
                  <a
                    href={e.ticket_url || "/shop"}
                    target={e.ticket_url ? "_blank" : undefined}
                    rel={e.ticket_url ? "noreferrer" : undefined}
                    className="btn-primary cursor-hover !py-2.5 !px-6 !text-[0.65rem] inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <TicketIcon className="w-4 h-4" /> Get Tickets
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 glass glow-border rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div>
          <p className="eyebrow mb-3">Want DJ Chemboi at your event?</p>
          <h3 className="font-display text-2xl md:text-3xl text-bone">Let's build something loud together.</h3>
        </div>
        <Link to="/booking" className="btn-primary cursor-hover whitespace-nowrap">Book Now</Link>
      </motion.div>
    </main>
  );
}
