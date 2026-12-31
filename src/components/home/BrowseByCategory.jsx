import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { icon: "fa fa-image", label: "Art" },
  { icon: "fa fa-music", label: "Music" },
  { icon: "fa fa-search", label: "Domain Names" },
  { icon: "fa fa-globe", label: "Virtual Worlds" },
  { icon: "fa fa-vcard", label: "Trading Cards" },
  { icon: "fa fa-th", label: "Collectibles" },
];

const BrowseByCategory = () => {
  return (
    <section id="section-category" className="no-top">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>Browse by category</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {categories.map((category, index) => (
            <div
              className="col-md-2 col-sm-4 col-6 mb-sm-30"
              key={category.label}
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <Link to="/explore" className="icon-box style-2 rounded">
                <i className={category.icon}></i>
                <span>{category.label}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseByCategory;
