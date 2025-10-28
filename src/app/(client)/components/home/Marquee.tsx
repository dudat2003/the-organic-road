"use client";
import { useRef } from "react";
import marquee from "@/app/(client)/assets/home/marquee.png";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import GoToStoreButton from "@/app/(client)/components/shared-component/GoToStoreButton";

type Props = {};

const Marquee = (props: Props) => {
  const containerRef = useRef(null);
  const image1Ref = useRef(null);
  const image2Ref = useRef(null);

  useGSAP(() => {
    const images = gsap.utils.toArray([image1Ref.current, image2Ref.current]);

    const tl = gsap.timeline({
      repeat: -1,
      defaults: {
        ease: "none",
        duration: 10,
      },
    });

    // Set initial positions
    gsap.set(images, { xPercent: 0 });

    // Animate both images
    tl.to(images, {
      xPercent: -105,
      force3D: true,
    });

    return () => {
      tl.kill();
    };
  }, []);
  return (
    <div className="w-full  ">
      <div className="w-full h-[4vh] md:h-[8vh] bg-gradient-to-l from-[#2f823e] via-[#005d06] to-[#176024]" />
      <div
        ref={containerRef}
        className="flex md:h-[15vh] gap-[5%] overflow-hidden"
      >
        <Image
          ref={image1Ref}
          src={marquee}
          alt=""
          className="md:animate-marquee h-full object-contain max-sm:scale-125 "
        />
        <Image
          ref={image2Ref}
          src={marquee}
          alt=""
          className="md:animate-marquee    object-contain max-sm:scale-125"
        />
      </div>
      <div className="w-full -z-50   h-[8vh] text-2xl font-medium text-[#9cee69] bg-gradient-to-l from-[#2f823e] via-[#005d06] to-[#176024] flex items-center justify-between px-2 md:px-[10%]">
        <div className="  ">Latest information</div>
        <GoToStoreButton />
      </div>
    </div>
  );
};

export default Marquee;
