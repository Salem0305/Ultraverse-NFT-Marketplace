import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AOS from "aos";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { fetchAuthor } from "../api/client";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [following, setFollowing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [authorId]);

  useEffect(() => {
    let cancelled = false;

    const loadAuthor = async () => {
      setLoading(true);
      setError("");
      setFollowing(false);
      setCopied(false);

      if (!authorId) {
        setError("Author not found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetchAuthor(authorId);
        if (!cancelled) {
          setAuthor(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load this author.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAuthor();

    return () => {
      cancelled = true;
    };
  }, [authorId]);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, author]);

  const followerCount = author
    ? author.followers + (following ? 1 : 0)
    : 0;

  const copyAddress = async () => {
    if (!author?.address) {
      return;
    }

    try {
      await navigator.clipboard.writeText(author.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      setCopied(false);
    }
  };

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              {error && (
                <div className="col-md-12 text-center">
                  <p>{error}</p>
                  <Link to="/" className="btn-main">
                    Back to home
                  </Link>
                </div>
              )}

              {!error && (
                <>
                  <div className="col-md-12">
                    <div className="d_profile de-flex">
                      <div className="de-flex-col">
                        <div className="profile_avatar">
                          {loading ? (
                            <Skeleton
                              width="150px"
                              height="150px"
                              borderRadius="50%"
                            />
                          ) : (
                            <img src={author.authorImage} alt={author.authorName} />
                          )}

                          <i className="fa fa-check"></i>
                          <div className="profile_name">
                            <h4>
                              {loading ? (
                                <Skeleton
                                  width="180px"
                                  height="24px"
                                  borderRadius="4px"
                                />
                              ) : (
                                <>
                                  {author.authorName}
                                  <span className="profile_username">
                                    @{author.tag}
                                  </span>
                                  <span id="wallet" className="profile_wallet">
                                    {author.address}
                                  </span>
                                  <button
                                    id="btn_copy"
                                    title="Copy Text"
                                    type="button"
                                    onClick={copyAddress}
                                  >
                                    {copied ? "Copied" : "Copy"}
                                  </button>
                                </>
                              )}
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="profile_follow de-flex">
                        <div className="de-flex-col">
                          <div className="profile_follower">
                            {loading ? (
                              <Skeleton
                                width="110px"
                                height="18px"
                                borderRadius="4px"
                              />
                            ) : (
                              `${followerCount} followers`
                            )}
                          </div>
                          {!loading && (
                            <button
                              type="button"
                              className="btn-main"
                              onClick={() => setFollowing((value) => !value)}
                            >
                              {following ? "Unfollow" : "Follow"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="de_tab tab_simple">
                      <AuthorItems
                        items={author?.nftCollection || []}
                        authorId={author?.authorId}
                        authorImage={author?.authorImage}
                        loading={loading}
                      />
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

export default Author;
