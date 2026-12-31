import React from "react";
import NftCard from "../UI/NftCard";
import NftCardSkeleton from "../UI/NftCardSkeleton";

const AuthorItems = ({ items, authorId, authorImage, loading }) => {
  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {loading &&
            new Array(8).fill(0).map((_, index) => (
              <NftCardSkeleton key={index} />
            ))}

          {!loading &&
            items.map((item) => (
              <NftCard
                key={item.nftId}
                item={item}
                authorId={authorId}
                authorImage={authorImage}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
