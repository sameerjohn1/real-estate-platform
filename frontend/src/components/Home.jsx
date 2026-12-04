import { motion, useScroll } from "framer-motion";
import Navbar from "../components/Navbar";
import House3D from "../components/House3D";

// Unsplash photos — replace with your own (or your API data) any time
const IMG = {
  a: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=70",
  b: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=70",
  c: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=70",
  d: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70",
};

const listings = [
  {
    img: IMG.a,
    name: "Garden House, DHA Phase 6",
    city: "Lahore",
    price: "PKR 4.8 Cr",
    meta: "5 bed · 6 bath · 1 kanal",
  },
  {
    img: IMG.b,
    name: "Pool Villa, Bahria Town",
    city: "Islamabad",
    price: "PKR 7.2 Cr",
    meta: "6 bed · 7 bath · 2 kanal",
  },
  {
    img: IMG.c,
    name: "Modern Corner, Gulberg",
    city: "Lahore",
    price: "PKR 3.9 Cr",
    meta: "4 bed · 4 bath · 10 marla",
  },
  {
    img: IMG.d,
    name: "Courtyard Home, Clifton",
    city: "Karachi",
    price: "PKR 5.5 Cr",
    meta: "5 bed · 5 bath · 500 yd",
  },
];

const steps = [
  [
    "Search by what matters",
    "Filter by area, budget, size and distance to schools. Every listing is verified by our team before it goes live.",
  ],
  [
    "Look inside first",
    "Rotate the home, see each floor and walk the layout online before you book a single visit.",
  ],
  [
    "Visit, offer, close",
    "Book a viewing slot, chat with the agent and track your offer in one place.",
  ],
];

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <div id="top" className="home">
      <House3D progress={scrollYProgress} />
      <Navbar />

      <section className="hero">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Find the home
          <br />
          you can walk through
          <br />
          before you visit.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Browse verified houses, plots and apartments across Pakistan.
        </motion.p>
        <form className="search" onSubmit={(e) => e.preventDefault()}>
          <input
            placeholder="City or area, e.g. DHA Lahore"
            aria-label="Location"
          />
          <select aria-label="Type" defaultValue="house">
            <option value="house">House</option>
            <option value="plot">Plot</option>
            <option value="apartment">Apartment</option>
          </select>
          <button className="btn btn--brass">Search</button>
        </form>
        <span className="hint">Scroll to open the house</span>
      </section>

      <section className="stats">
        {[
          ["12,400", "verified listings"],
          ["38", "cities covered"],
          ["2,100", "agents on the platform"],
        ].map(([n, l]) => (
          <div key={l}>
            <b>{n}</b>
            <span>{l}</span>
          </div>
        ))}
      </section>

      <section id="story" className="story">
        {steps.map(([t, d], i) => (
          <motion.article
            key={t}
            className={`story__step ${i % 2 ? "right" : "left"}`}
            initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2>{t}</h2>
            <p>{d}</p>
          </motion.article>
        ))}
      </section>

      <section id="properties" className="props">
        <h2>Homes people are viewing this week</h2>
        <div className="props__grid">
          {listings.map((l, i) => (
            <motion.a
              href="/properties"
              key={l.name}
              className="card"
              style={{ marginTop: i % 2 ? 60 : 0 }}
              initial={{ opacity: 0, y: 70, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ y: -8, rotateY: i % 2 ? -3 : 3 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <img src={l.img} alt={l.name} loading="lazy" />
              <div>
                <small>{l.city}</small>
                <h3>{l.name}</h3>
                <p>{l.meta}</p>
                <strong>{l.price}</strong>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="agents" className="cta">
        <h2>Own a property? List it in ten minutes.</h2>
        <p>Add photos, set your price and reach buyers in your city today.</p>
        <a href="/signup" className="btn btn--brass">
          Create a free listing
        </a>
      </section>

      <footer id="contact" className="footer">
        <b>Maskan</b>
        <span>
          © {new Date().getFullYear()} Maskan Real Estate · hello@maskan.pk
        </span>
      </footer>
    </div>
  );
}
