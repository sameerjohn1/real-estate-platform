import { HiEye, HiHeart, HiOutlineHeart } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PropertyCard({
  property,
  isWishlisted = false,
  onToggleWishlist,
  fallbackImage,
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const image = property.images?.[0] || fallbackImage;
  const meta = [
    property.bhk,
    property.bathrooms ? `${property.bathrooms} bath` : null,
    property.areaSize ? `${property.areaSize} sq ft` : null,
  ]
    .filter(Boolean)
    .join(" • ");

  const handleWishlistClick = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    onToggleWishlist?.(property._id);
  };

  return (
    <article className="relative overflow-hidden rounded-[18px] border border-[rgba(233,228,218,0.12)] bg-night text-stone">
      <span
        className={`absolute left-2 top-2 z-[1] rounded-full border px-[0.6rem] py-[0.2rem] text-[0.7rem] font-semibold bg-[rgba(14,26,36,0.85)] ${
          property.isVerified
            ? "border-sage/40 text-sage"
            : "border-[rgba(233,228,218,0.2)] text-stone/70"
        }`}
      >
        {property.isVerified ? "Verified" : "Not verified"}
      </span>
      <Link
        to={`/property/${property._id}`}
        className="block text-inherit no-underline"
      >
        {image ? (
          <img
            src={image}
            alt={property.title}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              if (fallbackImage && e.currentTarget.src !== fallbackImage) {
                e.currentTarget.src = fallbackImage;
              }
            }}
            className="block aspect-[16/10] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center bg-night-2 text-[0.85rem] opacity-50">
            No image available
          </div>
        )}
        <div className="px-[1rem] pb-[1.1rem] pt-[0.9rem]">
          <div className="flex items-center justify-between gap-2">
            <small className="text-sage">{property.city}</small>
            <small className="capitalize text-stone/60">
              {property.propertyType}
            </small>
          </div>
          <h3 className="mb-2 mt-[0.2rem] font-serif text-[1.1rem] font-bold leading-[1.08]">
            {property.title}
          </h3>
          {meta && (
            <p className="mb-[0.7rem] text-[0.9rem] opacity-[0.65]">{meta}</p>
          )}
          <div className="mt-1 flex items-end justify-between gap-2">
            <strong className="text-brass">
              PKR {Number(property.price || 0).toLocaleString()}
            </strong>
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-[rgba(233,228,218,0.15)] bg-[rgba(14,26,36,0.8)] px-[0.5rem] py-[0.15rem] text-[0.7rem] text-stone/70">
              <HiEye size={13} /> {property.views ?? 0}
            </span>
          </div>
        </div>
      </Link>
      {(!user || user.role === "buyer") && (
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[rgba(233,228,218,0.2)] bg-[rgba(14,26,36,0.8)] text-brass transition-transform duration-200 hover:scale-110"
        >
          {isWishlisted ? <HiHeart size={20} /> : <HiOutlineHeart size={20} />}
        </button>
      )}
    </article>
  );
}
