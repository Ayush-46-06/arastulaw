export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  const options = ['All', ...(categories || [])];

  return (
    <div
      className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
      role="tablist"
      aria-label="Blog categories"
    >
      {options.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`shrink-0 whitespace-nowrap rounded-full px-3.5 sm:px-4 py-1.5 text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer border ${
              isActive
                ? 'bg-[#1B2B48] text-white border-[#1B2B48]'
                : 'bg-white text-[#2C3545] border-[#E2E8F0] hover:border-[#1B2B48]/50 hover:bg-[#FAF9F6]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
