import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { navItems, profile } from "../data/portfolio";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50"
    >
      <nav className="mx-auto grid h-20 max-w-shell grid-cols-[1fr_auto_1fr] items-center px-6">
        <a href="#hero" className="flex items-center gap-3 justify-self-start">
          <span className="brand-mark">L</span>
          <span className="hidden leading-none sm:block">
            <span className="block text-sm font-semibold text-white">{profile.name}</span>
            <span className="mt-1 block text-[11px] text-white/45">UI/UX Designer</span>
          </span>
        </a>

        <div className="nav-pill hidden md:flex">
          <a href="#hero" className="is-active">
            Home
          </a>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href={`mailto:${profile.email}`} className="top-contact justify-self-end">
          Contact
          <ArrowUpRight size={15} />
        </a>
      </nav>
    </motion.header>
  );
}
