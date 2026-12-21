export default function SearchBar({
  value,
  onChange,
  type,
  onTypeChange,
  onSubmit,
  loading = false,
  placeholder = "Search...",
  className = "",
  typeOptions = [
    { value: "Property Type", label: "Property Type" },
    { value: "house", label: "House" },
    { value: "plot", label: "Plot" },
    { value: "apartment", label: "Apartment" },
  ],
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={`flex max-w-[560px] gap-2 rounded-full border border-[rgba(233,228,218,0.2)] bg-[rgba(233,228,218,0.1)] p-2 backdrop-blur-[10px] ${className}`}
    >
      <input
        className="min-w-0 flex-1 border-0 bg-transparent px-4 font-sans text-base text-stone outline-none placeholder:text-stone/60"
        placeholder={placeholder}
        aria-label="Location"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <select
        aria-label="Type"
        value={type}
        onChange={(e) => onTypeChange(e.target.value)}
        className="min-w-0 flex-[0_0_auto] border-0 bg-transparent px-4 font-sans text-base text-stone outline-none"
      >
        {typeOptions.map((option) => (
          <option key={option.value} value={option.value} className="text-black">
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="inline-block cursor-pointer rounded-full border-0 bg-brass px-[1.4rem] py-[0.8rem] font-sans text-[0.95rem] font-semibold text-night no-underline transition-transform duration-200 hover:scale-105"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
