import Image from "next/image";
import React from "react";

function AboutSection() {
  return (
    <section
      id="about-section"
      className="relative before:content=[''] before:w-screen before:-z-50 lg:py-20 pt-10 pb-40 before:h-full before:bg-secondary-dark  before:top-1/2 before:left-1/2 overflow-visible before:absolute before:-translate-1/2 w-full mt-24 bg-secondary-dark  lg:min-h-197.5"
    >
      <div className="lg:max-w-1/2 z-50 flex flex-col lg:mt-6">
        <h3 className="tracking-widest text-main text-xl lg:text-4xl">
          // About me
        </h3>
        <h2 className="tracking-widest text-main text-sm lg:text-xl lg:mt-7 mt-4">
          [ <span className="text-accent">Designer</span> ] [{" "}
          <span className="text-accent">Stream Widget Coder</span> ]
        </h2>
        <p className="tracking-widest z-50 text-main text-xs lg:text-xl lg:mt-14 mt-5 text-justify">
          Hi i am Reza, i do coding for your personalized stream widgets, such
          as Youtube Chat CSS, Karaoke WIdget, Custom Trakteer Alert, Custom
          Trakteer Goal, Custom Clock widget
        </p>
      </div>
      <Image
        height={765}
        width={1078}
        alt="dereza about section pattern"
        src="/about-section-pattern.svg"
        className="absolute top-0 -right-16 origin-top-right scale-[1] sm:scale-[0.7] lg:scale-70  "
      />
      <Image
        width={816.5}
        height={118.5}
        alt="line decor"
        src="/line-decor.svg"
        className="absolute bottom-0 -left-16"
      />
    </section>
  );
}

export default AboutSection;
