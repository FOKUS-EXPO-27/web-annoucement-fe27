interface CampusSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function CampusSearch({ value, onChange, placeholder = "Cari nama kampus, prodi, atau kota..." }: CampusSearchProps) {
  return (
    <div className="relative w-full">
      <label htmlFor="campus-search" className="sr-only">
        Cari kampus atau program studi
      </label>

      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--fe-ink)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 3h6v2H9V3zm-4 4h2v2H5V7zm2-2h2v2H7V5zm8 0h2v2h-2V5zm2 2h2v2h-2V7zM5 9h2v6H5V9zm12 0h2v6h-2V9zm-2 6h2v2h-2v-2zm-8 0h2v2H7v-2zm2 2h6v2H9v-2zm7 0h2v2h-2v-2zm2 2h3v3h-3v-3z" />
        </svg>
      </span>

      <input
        id="campus-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pixel-box-sm min-h-[48px] w-full bg-white py-2.5 pr-12 pl-11 text-sm text-[var(--fe-ink)] placeholder:text-[var(--fe-muted)]/80 focus:outline-none focus:ring-2 focus:ring-[var(--fe-blue)]"
      />

      {value.trim().length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Hapus kata kunci pencarian"
          className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border-2 border-[var(--fe-ink)] bg-[var(--fe-coral)] font-display text-[10px] text-white active:translate-y-[calc(-50%+1px)]"
        >
          X
        </button>
      )}
    </div>
  );
}
