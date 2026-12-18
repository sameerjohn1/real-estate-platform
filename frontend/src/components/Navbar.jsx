import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const links = [
  ["Properties", "#properties"],
  ["How it works", "#story"],
  ["Agents", "#agents"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200); // hide when scrolling down, show when scrolling up
    setCompact(y > 60);
  });

  return (
    <motion.header
      className={`nav ${compact ? "nav--compact" : ""}`}
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <a href="#top" className="nav__logo">
        RealEstate
      </a>
      <nav className="nav__links">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a href="/login" className="btn btn--brass">
        Sign in
      </a>
    </motion.header>
  );
}
