import Image from "next/image";
import React from "react";

function HeroSection() {
  return (
    <section
      id="hero-section"
      className="z-10 relative w-full min-h-[85vh] lg:min-h-197.5"
    >
      <div className="absolute w-fit h-fit bottom-0 right-0 text-right">
        <div className="relative">
          <Image
            width={676.72}
            height={574.4}
            src="/blob-line-decor.svg"
            alt=""
            className="absolute top-[calc(50%-30px)] scale-150 -z-2 left-1/2 -translate-1/2"
          />
          <h1 className="font-bebas text-8xl lg:text-9xl">DEREZA</h1>
          <h2 className="text-xl lg:text-3xl">Vtuber Stream widget coder </h2>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
