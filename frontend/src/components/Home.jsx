import { useCallback, useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import {
  HiCurrencyDollar,
  HiHome,
  HiLightningBolt,
  HiOfficeBuilding,
  HiShieldCheck,
  HiVideoCamera,
} from "react-icons/hi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import House3D from "../components/House3D";
import SearchBar from "../components/commons/SearchBar";
import PropertyCard from "../components/commons/PropertyCard";
import API_URL from "../config";
import { useAuth } from "../context/AuthContext";

const IMG = {
  a: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=70",
  b: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=70",
  c: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=70",
  d: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70",
};

const CARD_FALLBACK = IMG.a.replace("w=900&q=70", "w=480&q=50");

const listings = [
  {
    img: IMG.a,
    name: "Garden House, DHA Phase 6",
    city: "Lahore",
    price: "PKR 4.8 Cr",
    meta: "5 bed • 6 bath • 1 kanal",
  },
  {
    img: IMG.b,
    name: "Pool Villa, Bahria Town",
    city: "Islamabad",
    price: "PKR 7.2 Cr",
    meta: "6 bed • 7 bath • 2 kanal",
  },
  {
    img: IMG.c,
    name: "Modern Corner, Gulberg",
    city: "Lahore",
    price: "PKR 3.9 Cr",
    meta: "4 bed • 4 bath • 10 marla",
  },
  {
    img: IMG.d,
    name: "Courtyard Home, Clifton",
    city: "Karachi",
    price: "PKR 5.5 Cr",
    meta: "5 bed • 5 bath • 500 yd",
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
  const { user, token } = useAuth();
  const [wishlistedIds, setWishlistedIds] = useState([]);
  const [properties, setProperties] = useState([]);
  const [propertyCounts, setPropertyCounts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyType, setPropertyType] = useState("Select Type");

  const navigate = useNavigate();

  const fetchWishlist = useCallback(async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${API_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWishlistedIds(
        res.data
          .filter((item) => item.property)
          .map((item) => String(item.property._id)),
      );
    } catch (err) {
      console.error("Failed to fetch wishlist", err);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      Promise.resolve().then(fetchWishlist);
    }
  }, [user, fetchWishlist]);

  const handleToggleWishlist = async (propertyId) => {
    if (!token) return;

    const id = String(propertyId);
    const isWishlisted = wishlistedIds.includes(id);

    try {
      if (isWishlisted) {
        await axios.delete(`${API_URL}/api/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setWishlistedIds((prev) => prev.filter((item) => item !== id));
      } else {
        await axios.post(
          `${API_URL}/api/wishlist/${id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );
        setWishlistedIds((prev) => [...prev, id]);
      }
    } catch (err) {
      console.error("Failed to toggle wishlist:", err);
    }
  };

  useEffect(() => {
    let active = true;

    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [countsRes, propertiesRes] = await Promise.all([
          axios.get(`${API_URL}/api/property/counts`),
          axios.get(`${API_URL}/api/property?city=`),
        ]);

        if (!active) return;

        if (countsRes.data.success) {
          setPropertyCounts(countsRes.data.counts);
        }
        setProperties(
          propertiesRes.data.properties || propertiesRes.data || [],
        );
        setError(null);
      } catch (err) {
        if (!active) return;
        console.error("Failed to load home data:", err);
        setError("Failed to load properties. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (searchTerm.trim()) params.append("city", searchTerm.trim());
    if (propertyType !== "Select Type") {
      params.append("propertyType", propertyType);
    }
    navigate(`/properties?${params.toString()}`);
  };

  const categories = [
    {
      name: "Modern Flats",
      count: propertyCounts?.flat || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "flat",
    },
    {
      name: "Luxury Villas",
      count: propertyCounts?.villa || 0,
      icon: <HiHome size={32} />,
      type: "villa",
    },
    {
      name: "Penthouse",
      count: propertyCounts?.penthouse || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "penthouse",
    },
    {
      name: "Commercial",
      count: propertyCounts?.commercial || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "commercial",
    },
  ];

  const features = [
    {
      title: "Verified Trust",
      desc: "Every listing is strictly audited for ownership, condition, and legality.",
      icon: <HiShieldCheck size={24} />,
    },
    {
      title: "Smart Search",
      desc: "Our AI-driven algorithms help you find the best matches based on preferences.",
      icon: <HiLightningBolt size={24} />,
    },
    {
      title: "Best Value",
      desc: "Direct-from-owner listings and zero-commission options to ensure competitive prices.",
      icon: <HiCurrencyDollar size={24} />,
    },
    {
      title: "Virtual Tours",
      desc: "High-definition 3D tours allow you to experience the property from home.",
      icon: <HiVideoCamera size={24} />,
    },
  ];

  return (
    <div id="top" className="relative overflow-x-clip">
      <House3D progress={scrollYProgress} />
      <Navbar />

      <section className="relative z-[1] flex min-h-screen flex-col justify-center gap-[1.4rem] px-[6vw] pb-16 pt-28">
        <motion.h1
          className="max-w-[14ch] font-serif text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[1.08]"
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
          className="max-w-[34ch] text-[1.15rem] opacity-80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Browse verified houses, plots and apartments across Pakistan.
        </motion.p>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          type={propertyType}
          onTypeChange={setPropertyType}
          onSubmit={handleSearch}
          loading={loading}
          placeholder="City or area, e.g. DHA Lahore"
          typeOptions={[
            { value: "Select Type", label: "Select Type" },
            ...categories.map(({ type, name }) => ({
              value: type,
              label: name,
            })),
          ]}
        />
        {error && <p className="text-sm text-red-300">{error}</p>}
        <span className="text-[0.85rem] opacity-[0.55]">
          Scroll to open the house
        </span>
      </section>

      <section className="relative z-[1] flex flex-wrap justify-center gap-12 bg-[linear-gradient(transparent,rgba(14,26,36,0.85))] px-[6vw] py-16">
        {[
          ["12,400", "verified listings"],
          ["38", "cities covered"],
          ["2,100", "agents on the platform"],
        ].map(([n, l]) => (
          <div key={l}>
            <b className="block font-serif text-[2.6rem] font-bold text-brass">
              {n}
            </b>
            <span className="opacity-70">{l}</span>
          </div>
        ))}
      </section>

      <section
        id="categories"
        className="relative z-[1] bg-[linear-gradient(rgba(14,26,36,0.85),#0e1a24)] px-[6vw] py-24"
      >
        <h2 className="mb-12 max-w-[18ch] font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
          Explore by category
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[1.6rem]">
          {categories.map((category) => (
            <motion.button
              key={category.type}
              type="button"
              onClick={() => {
                setPropertyType(category.type);
                navigate(`/properties?propertyType=${category.type}`);
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="flex cursor-pointer flex-col items-start gap-4 rounded-[18px] border border-[rgba(233,228,218,0.12)] bg-night-2 px-[1.4rem] py-[1.6rem] text-left text-stone transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="text-brass">{category.icon}</span>
              <strong className="font-serif text-[1.35rem] font-bold">
                {category.name}
              </strong>
              <span className="text-[0.9rem] text-sage">
                {category.count} listings
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section
        id="features"
        className="relative z-[1] bg-night-2 px-[6vw] py-24"
      >
        <h2 className="mb-12 max-w-[18ch] font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
          Why choose RealEstate
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[1.6rem]">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="rounded-[18px] border border-[rgba(233,228,218,0.12)] bg-night p-[1.4rem]"
            >
              <span className="text-brass">{feature.icon}</span>
              <h3 className="mb-2 mt-4 font-serif text-[1.25rem] font-bold">
                {feature.title}
              </h3>
              <p className="text-[0.95rem] leading-[1.6] opacity-70">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="story" className="relative z-[1] px-[6vw]">
        {steps.map(([t, d], i) => (
          <motion.article
            key={t}
            className={`flex min-h-screen max-w-[440px] flex-col justify-center max-[720px]:m-0 max-[720px]:max-w-full max-[720px]:justify-end max-[720px]:pb-24 ${i % 2 ? "ml-auto" : ""}`}
            initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
              {t}
            </h2>
            <p className="mt-4 text-[1.1rem] leading-[1.6] opacity-80">{d}</p>
          </motion.article>
        ))}
      </section>

      <section
        id="properties"
        className="relative z-[1] bg-night px-[6vw] py-24"
      >
        <h2 className="mb-12 max-w-[18ch] font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
          Homes people are viewing this week
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[1.6rem] [perspective:1000px]">
          {listings.map((l, i) => (
            <motion.div
              key={l.name}
              className={i % 2 ? "mt-[60px] max-[720px]:!mt-0" : ""}
              initial={{ opacity: 0, y: 70, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ y: -8, rotateY: i % 2 ? -3 : 3 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/properties"
                className="block overflow-hidden rounded-[18px] bg-night-2 text-inherit no-underline"
              >
                <img
                  src={l.img}
                  alt={l.name}
                  loading="lazy"
                  className="block aspect-[4/3] w-full object-cover"
                />
                <div className="px-[1.2rem] pb-[1.4rem] pt-[1.1rem]">
                  <small className="text-sage">{l.city}</small>
                  <h3 className="mb-2 mt-[0.2rem] font-serif text-[1.25rem] font-bold leading-[1.08]">
                    {l.name}
                  </h3>
                  <p className="mb-[0.7rem] text-[0.9rem] opacity-[0.65]">
                    {l.meta}
                  </p>
                  <strong className="text-brass">{l.price}</strong>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="latest" className="relative z-[1] bg-night-2 px-[6vw] py-24">
        <h2 className="mb-12 max-w-[18ch] font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
          Latest listings
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,260px))] justify-start gap-[1.4rem]">
          {properties
            .filter((p) => p)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 6)
            .map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
                isWishlisted={wishlistedIds.includes(String(property._id))}
                onToggleWishlist={handleToggleWishlist}
                fallbackImage={CARD_FALLBACK}
              />
            ))}
        </div>
      </section>

      <section
        id="agents"
        className="relative z-[1] flex flex-col items-center gap-[1.2rem] bg-night-2 px-[6vw] py-32 text-center"
      >
        <h2 className="font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.08]">
          Own a property? List it in ten minutes.
        </h2>
        <p className="opacity-75">
          Add photos, set your price and reach buyers in your city today.
        </p>
        <Link
          to="/signup"
          className="inline-block cursor-pointer rounded-full border-0 bg-brass px-[1.4rem] py-[0.8rem] font-sans text-[0.95rem] font-semibold text-night no-underline transition-transform duration-200 hover:scale-105"
        >
          Create a free listing
        </Link>
      </section>

      <footer
        id="contact"
        className="relative z-[1] flex flex-wrap justify-between gap-4 bg-night px-[6vw] py-8 text-[0.9rem] opacity-[0.85]"
      >
        <b>RealEstate</b>
        <div className="flex items-center gap-4">
          {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
            (Icon, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Social link ${idx + 1}`}
                className="cursor-pointer text-brass transition-colors duration-200 hover:text-sage"
              >
                <Icon size={18} />
              </button>
            ),
          )}
        </div>
        <span>© {new Date().getFullYear()} RealEstate • hello@maskan.pk</span>
      </footer>
    </div>
  );
}
