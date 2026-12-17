import PageTitle from "@/components/pageTitle";
import ServiceCard from "@/components/services/serviceCard";
import { servicesCatalog } from "@/db/servicesContent";
import SlideUp from "@/utils/animations/slideUp";
import React from "react";

const CREATIVE_SLUGS = ["graphics-designing", "video-editing"];

export const metadata = { title: "Creatives | OrbitGrow" };

const Creatives = () => {
  const creatives = servicesCatalog.filter((item) =>
    CREATIVE_SLUGS.includes(item.slug)
  );

  return (
    <>
      <PageTitle title={"Creatives"} currentPage={"Creatives"} />
      <section className="services all__services py__130">
        <div className="container">
          <div className="row justify-content-center">
            {creatives.map((item, index) => (
              <SlideUp
                key={item.slug}
                className="col-xl-4 col-md-6 mb-5"
                delay={index + 1}
              >
                <ServiceCard
                  title={item.title}
                  description={item.description}
                  imgSrc={item.imgSrc}
                  href={`/services/${item.slug}`}
                />
              </SlideUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Creatives;