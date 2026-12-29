"use client";

import { Search } from "lucide-react";

interface ListingFiltersProps {
  options: { value: string; label: string }[];
  active: string;
  onSelect: (value: string) => void;
  search: string;
  onSearch: (value: string) => void;
  placeholder: string;
}

/** Category pills and search field shown above the news, opinions and events lists. */
export function ListingFilters({
  options,
  active,
  onSelect,
  search,
  onSearch,
  placeholder,
}: ListingFiltersProps) {
  return (
    <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-border bg-secondary p-3 md:p-4">
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`rounded-full border px-5 py-2.5 font-bold transition-colors cursor-pointer ${
              active === option.value
                ? "border-club-purple bg-club-purple text-white"
                : "border-border bg-white text-club-purple hover:border-club-purple"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <label className="relative block w-full shrink-0 lg:w-80 xl:w-96">
        <input
          type="text"
          placeholder={placeholder}
          className="w-full rounded-full border border-border bg-white py-3 pr-5 pl-14 transition-colors placeholder:text-muted-foreground focus:border-club-purple focus:outline-none"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <span className="pointer-events-none absolute left-1.5 top-1/2 flex size-9.5 -translate-y-1/2 items-center justify-center rounded-full bg-club-purple text-white">
          <Search size={18} />
        </span>
      </label>
    </div>
  );
}
