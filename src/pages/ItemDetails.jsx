import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AOS from "aos";
import EthImage from "../images/ethereum.svg";
import { fetchItemDetails } from "../api/client";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { nftId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [nftId]);

  useEffect(() => {
    let cancelled = false;

    const loadItem = async () => {
      setLoading(true);
      setError("");

      if (!nftId) {
        setError("Item not found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetchItemDetails(nftId);
        if (!cancelled) {
          setItem(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load this item.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadItem();

    return () => {
      cancelled = true;
    };
  }, [nftId]);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, item]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              {error && (
                <div className="col-md-12 text-center">
                  <p>{error}</p>
                  <Link to="/explore" className="btn-main">
                    Back to explore
                  </Link>
                </div>
              )}

              {!error && loading && (
                <>
                  <div className="col-md-6 text-center">
                    <Skeleton width="100%" height="400px" borderRadius="8px" />
                  </div>
                  <div className="col-md-6">
                    <div className="item_info">
                      <Skeleton width="70%" height="36px" borderRadius="4px" />
                      <div className="spacer-20"></div>
                      <Skeleton width="100%" height="80px" borderRadius="4px" />
                      <div className="spacer-20"></div>
                      <Skeleton width="40%" height="20px" borderRadius="4px" />
                      <div className="spacer-10"></div>
                      <Skeleton width="50%" height="20px" borderRadius="4px" />
                      <div className="spacer-20"></div>
                      <Skeleton width="30%" height="24px" borderRadius="4px" />
                    </div>
                  </div>
                </>
              )}

              {!error && !loading && item && (
                <>
                  <div className="col-md-6 text-center" data-aos="fade-right">
                    <img
                      src={item.nftImage}
                      className="img-fluid img-rounded mb-sm-30 nft-image"
                      alt={item.title}
                    />
                  </div>
                  <div className="col-md-6" data-aos="fade-left">
                    <div className="item_info">
                      <h2>
                        {item.title} #{item.tag}
                      </h2>

                      <div className="item_info_counts">
                        <div className="item_info_views">
                          <i className="fa fa-eye"></i>
                          {item.views}
                        </div>
                        <div className="item_info_like">
                          <i className="fa fa-heart"></i>
                          {item.likes}
                        </div>
                      </div>
                      <p>{item.description}</p>
                      <div className="d-flex flex-row">
                        <div className="mr40">
                          <h6>Owner</h6>
                          <div className="item_author">
                            <div className="author_list_pp">
                              <Link to={`/author/${item.ownerId}`}>
                                <img
                                  className="lazy"
                                  src={item.ownerImage}
                                  alt={item.ownerName}
                                />
                                <i className="fa fa-check"></i>
                              </Link>
                            </div>
                            <div className="author_list_info">
                              <Link to={`/author/${item.ownerId}`}>
                                {item.ownerName}
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div></div>
                      </div>
                      <div className="de_tab tab_simple">
                        <div className="de_tab_content">
                          <h6>Creator</h6>
                          <div className="item_author">
                            <div className="author_list_pp">
                              <Link to={`/author/${item.creatorId}`}>
                                <img
                                  className="lazy"
                                  src={item.creatorImage}
                                  alt={item.creatorName}
                                />
                                <i className="fa fa-check"></i>
                              </Link>
                            </div>
                            <div className="author_list_info">
                              <Link to={`/author/${item.creatorId}`}>
                                {item.creatorName}
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="spacer-40"></div>
                        <h6>Price</h6>
                        <div className="nft-item-price">
                          <img src={EthImage} alt="" />
                          <span>{item.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
