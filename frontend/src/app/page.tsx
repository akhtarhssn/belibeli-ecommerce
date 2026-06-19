import Banner from "@/components/home/Banner";
import CategoryRow from "@/components/home/CategoryRow";
import FlashSale from "@/components/home/FlashSale";
import TodaysForYou from "@/components/home/TodaysForYou";
import BestSellingStore from "@/components/home/BestSellingStore";
import FilteredResults from "@/components/home/FilteredResults";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const searchQuery = resolvedSearchParams.search || "";
  const categoryFilter = resolvedSearchParams.category || "";

  const isFiltered = searchQuery.length > 0 || categoryFilter.length > 0;

  return (
    <div className="home-page">
      {/* Only show the hero banner when not filtering */}
      {!isFiltered && <Banner />}

      {/* Compact filter context bar — only shown when a filter is active */}
      {isFiltered && (
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-0">
          <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
            <span className="text-gray-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
            </span>
            <a href="/" className="hover:text-gray-800 transition">Home</a>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-semibold">
              {searchQuery ? `"${searchQuery}"` : categoryFilter}
            </span>
          </div>
        </div>
      )}

      <CategoryRow activeCategory={categoryFilter} />

      {/* Filtered results appear immediately below categories — no hero in the way */}
      {isFiltered && (
        <FilteredResults searchQuery={searchQuery} categoryFilter={categoryFilter} />
      )}

      {/* Normal sections only when not filtering */}
      {!isFiltered && (
        <>
          <FlashSale />
          <TodaysForYou searchQuery="" categoryFilter="" />
          <BestSellingStore />
        </>
      )}

      {/* Always show Best Selling Store at bottom when filtering */}
      {isFiltered && <BestSellingStore />}
    </div>
  );
}
