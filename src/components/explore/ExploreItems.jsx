import React, { useEffect, useState } from "react";
import AOS from "aos";
import { fetchExplore } from "../../api/client";
import NftCard from "../UI/NftCard";
import NftCardSkeleton from "../UI/NftCardSkeleton";

const INITIAL_VISIBLE = 8;
const LOAD_MORE_COUNT = 4;

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadItems = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetchExplore(filter);
        if (!cancelled) {
          setItems(response.data);
          setVisibleCount(INITIAL_VISIBLE);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load explore items.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadItems();

    return () => {
      cancelled = true;
    };
  }, [filter]);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, items, visibleCount]);

  const visibleItems = items.slice(0, visibleCount);

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading &&
        new Array(8).fill(0).map((_, index) => (
          <NftCardSkeleton key={index} />
        ))}

      {!loading && error && (
        <div className="col-md-12 text-center">
          <p>{error}</p>
        </div>
      )}

      {!loading &&
        !error &&
        visibleItems.map((item) => (
          <NftCard
            key={item.nftId}
            item={item}
            columnClass="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          />
        ))}

      {!loading && !error && visibleCount < items.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={() =>
              setVisibleCount((count) => count + LOAD_MORE_COUNT)
            }
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
