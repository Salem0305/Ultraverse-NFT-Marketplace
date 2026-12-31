import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import AOS from "aos";
import { fetchNewItems } from "../../api/client";
import { carouselSettings } from "../UI/carouselSettings";
import NftCard from "../UI/NftCard";
import NftCardSkeleton from "../UI/NftCardSkeleton";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadItems = async () => {
      try {
        const response = await fetchNewItems();
        if (!cancelled) {
          setItems(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load new items.");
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
  }, []);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, items]);

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {loading &&
            new Array(4).fill(0).map((_, index) => (
              <NftCardSkeleton key={index} />
            ))}

          {!loading && error && (
            <div className="col-md-12 text-center">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="col-lg-12" data-aos="fade-up">
              <Slider {...carouselSettings} className="nft-slider">
                {items.map((item) => (
                  <div key={item.id}>
                    <NftCard item={item} columnClass="" />
                  </div>
                ))}
              </Slider>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewItems;
