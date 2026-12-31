import React from "react";

const features = [
  {
    icon: "icon_wallet",
    title: "Set up your wallet",
  },
  {
    icon: "icon_cloud-upload_alt",
    title: "Add your NFT's",
  },
  {
    icon: "icon_tags_alt",
    title: "Sell your NFT's",
  },
];

const LandingIntro = () => {
  return (
    <section id="section-intro" className="no-top no-bottom">
      <div className="container">
        <div className="row">
          {features.map((feature, index) => (
            <div
              className="col-lg-4 col-md-6 mb-sm-30"
              key={feature.title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="feature-box f-boxed style-3">
                <i className={`bg-color-2 i-boxed ${feature.icon}`}></i>
                <div className="text">
                  <h4>{feature.title}</h4>
                  <p>
                    Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium doloremque laudantium, totam rem.
                  </p>
                </div>
                <i className={`wm ${feature.icon}`}></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingIntro;
