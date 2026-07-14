import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CartIcon, UserIcon } from "./icons";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/", label: "About", hash: "about" },
  { to: "/", label: "Mixes", hash: "mixes" },
  { to: "/events", label: "Events" },
  { to: "/", label: "Gallery", hash: "gallery" },
  { to: "/shop", label: "Shop" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    setOpen(false);
    if (link.hash) {
      if (location.pathname === "/") {
        document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => document.getElementById(link.hash)?.scrollIntoView({ behavior: "smooth" }), 300);
      }
    } else {
      navigate(link.to);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "py-6 bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-10">
        <button onClick={() => handleNav({ to: "/" })} className="font-display text-sm md:text-base tracking-widest2 cursor-hover">
          DJ<span className="text-cyan-300">CHEMBOI</span>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l)}
              className="text-xs tracking-widest uppercase text-white/70 hover:text-cyan-300 transition-colors cursor-hover font-mono"
            >
              {l.label}
            </button>
          ))}
          <Link to="/booking" className="text-xs tracking-widest uppercase text-white/70 hover:text-cyan-300 transition-colors cursor-hover font-mono">
            Booking
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/cart" className="cursor-hover relative w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-cyan-300 hover:border-cyan-300/60 transition-all">
            <CartIcon className="w-4 h-4" />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-electric text-void text-[0.65rem] font-mono flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="cursor-hover w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-cyan-300 hover:border-cyan-300/60 transition-all"
            aria-label={user ? "Dashboard" : "Login"}
          >
            <UserIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <Link to="/cart" className="cursor-hover relative w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70">
            <CartIcon className="w-4 h-4" />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] min-h-[18px] rounded-full bg-gradient-to-br from-cyan-400 to-electric text-void text-[0.6rem] font-mono flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-[5px]">
              <span className={`block h-[2px] w-full bg-cyan-300 rounded-full transition-all duration-300 origin-center ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-full bg-cyan-300 rounded-full transition-all duration-300 ${open ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-[2px] w-full bg-cyan-300 rounded-full transition-all duration-300 origin-center ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass mt-4 mx-4 rounded-2xl p-6 flex flex-col gap-5">
          {navLinks.map((l) => (
            <button key={l.label} onClick={() => handleNav(l)} className="text-left text-sm tracking-widest uppercase text-white/80 font-mono">
              {l.label}
            </button>
          ))}
          <Link to="/booking" onClick={() => setOpen(false)} className="text-left text-sm tracking-widest uppercase text-white/80 font-mono">
            Booking
          </Link>
          <Link to={user ? "/dashboard" : "/login"} onClick={() => setOpen(false)} className="text-left text-sm tracking-widest uppercase text-white/80 font-mono">
            {user ? "Dashboard" : "Login / Register"}
          </Link>
        </div>
      )}
    </header>
  );
}
