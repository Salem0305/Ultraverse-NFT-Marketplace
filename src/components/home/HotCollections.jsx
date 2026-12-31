import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import AOS from "aos";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchHotCollections } from "../../api/client";
import { carouselSettings } from "../UI/carouselSettings";
import Skeleton from "../UI/Skeleton";

const CollectionSkeleton = () => (
  <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12">
    <div className="nft_coll">
      <div className="nft_wrap">
        <Skeleton width="100%" height="200px" borderRadius="8px" />
      </div>
      <div className="nft_coll_pp">
        <Skeleton width="50px" height="50px" borderRadius="50%" />
      </div>
      <div className="nft_coll_info">
        <Skeleton width="60%" height="18px" borderRadius="4px" />
        <Skeleton width="40%" height="14px" borderRadius="4px" />
      </div>
    </div>
  </div>
);

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadCollections = async () => {
      try {
        const response = await fetchHotCollections();
        if (!cancelled) {
          setCollections(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load hot collections.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadCollections();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, collections]);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {loading &&
            new Array(4).fill(0).map((_, index) => (
              <CollectionSkeleton key={index} />
            ))}

          {!loading && error && (
            <div className="col-md-12 text-center">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="col-lg-12" data-aos="fade-up">
              <Slider {...carouselSettings} className="nft-slider">
                {collections.map((collection) => (
                  <div key={collection.id}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt={collection.title}
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${collection.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt=""
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <h4>{collection.title}</h4>
                        </Link>
                        <span>ERC-{collection.code}</span>
                      </div>
                    </div>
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

export default HotCollections;
