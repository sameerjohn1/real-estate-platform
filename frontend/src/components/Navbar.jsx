import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const links = user
    ? [
        {
          label: user?.role === "buyer" ? "Browse properties" : "Home",
          to: user?.role === "buyer" ? "/properties" : "/",
        },
        ...(user?.role === "seller"
          ? [{ label: "Dashboard", to: "/dashboard" }]
          : []),
        ...(user?.role === "admin"
          ? [{ label: "Admin Panel", to: "/admin-dashboard" }]
          : []),
        { label: "Wishlist", to: "/wishlist" },
        { label: "Messages", to: "/chat-messages" },
        { label: "Contact Us", to: "/contact" },
      ]
    : [{ label: "Browse properties", to: "/properties" }];

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
    setCompact(y > 60);
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className={`fixed top-4 left-1/2 z-50 w-[min(960px,92vw)] -translate-x-1/2 rounded-2xl border border-[rgba(233,228,218,0.15)] px-5 py-3 backdrop-blur-[14px] transition-[background,width] duration-300 ${
        compact ? "bg-[rgba(14,26,36,0.92)]" : "bg-[rgba(14,26,36,0.55)]"
      }`}
      animate={{ y: hidden && !menuOpen ? -110 : 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex shrink-0 items-center">
          <Link
            to="/"
            onClick={closeMenu}
            className="font-serif text-[1.3rem] font-bold text-stone no-underline"
          >
            RealEstate
          </Link>
        </div>

        <nav className="hidden items-center gap-[1.6rem] min-[721px]:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[0.95rem] text-stone/80 no-underline transition-colors hover:text-brass"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 min-[721px]:flex">
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="cursor-pointer rounded-full border-0 bg-brass px-5 py-3 font-semibold text-night transition-transform hover:scale-105"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full bg-brass px-5 py-3 font-semibold text-night no-underline transition-transform hover:scale-105"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full border border-brass px-5 py-3 font-semibold text-brass no-underline transition-colors hover:bg-brass hover:text-night"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-brass/40 bg-transparent min-[721px]:hidden"
        >
          <motion.span
            animate={{
              rotate: menuOpen ? 45 : 0,
              y: menuOpen ? 7 : 0,
            }}
            className="h-[2px] w-5 rounded-full bg-stone"
          />
          <motion.span
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="h-[2px] w-5 rounded-full bg-stone"
          />
          <motion.span
            animate={{
              rotate: menuOpen ? -45 : 0,
              y: menuOpen ? -7 : 0,
            }}
            className="h-[2px] w-5 rounded-full bg-stone"
          />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <motion.div
        initial={false}
        animate={{
          height: menuOpen ? "auto" : 0,
          opacity: menuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden min-[721px]:hidden"
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
      >
        <nav className="flex flex-col gap-1 border-t border-stone/10 pt-4 mt-3">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm text-stone/80 no-underline transition-colors hover:bg-brass/10 hover:text-brass"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-2 flex gap-2 border-t border-stone/10 pt-4">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  logout();
                }}
                className="w-full rounded-full bg-brass px-5 py-3 font-semibold text-night"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex-1 rounded-full bg-brass px-4 py-3 text-center text-sm font-semibold text-night no-underline"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex-1 rounded-full border border-brass px-4 py-3 text-center text-sm font-semibold text-brass no-underline"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </motion.div>
    </motion.header>
  );
}
