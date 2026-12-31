import React from "react";
import Skeleton from "./Skeleton";

const NftCardSkeleton = ({ columnClass }) => {
  return (
    <div className={columnClass || "col-lg-3 col-md-6 col-sm-6 col-xs-12"}>
      <div className="nft__item">
        <div className="author_list_pp">
          <Skeleton width="50px" height="50px" borderRadius="50%" />
        </div>
        <div className="nft__item_wrap">
          <Skeleton width="100%" height="220px" borderRadius="8px" />
        </div>
        <div className="nft__item_info">
          <Skeleton width="70%" height="20px" borderRadius="4px" />
          <div className="nft-skeleton-meta">
            <Skeleton width="40%" height="16px" borderRadius="4px" />
            <Skeleton width="30px" height="16px" borderRadius="4px" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NftCardSkeleton;
