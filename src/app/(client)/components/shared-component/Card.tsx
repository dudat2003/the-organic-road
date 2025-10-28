"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { CircleArrowOutUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

type Props = {
  index: number;
  name: string;
  image: { src: string };
  description: string;
};

const Card = ({ card }: { card: Props }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      //  card
      const cardTween = gsap.fromTo(
        cardRef.current,
        {
          width: "25%",

          filter: "brightness(0.75)",
        },
        {
          width: "50%",
          filter: "brightness(1)",
          duration: 0.5,
          ease: "power2.inOut",
          paused: true,
          onStart: () => {
            const allCards = document.querySelectorAll(".card-info");
            allCards.forEach((cardElement) => {
              if (cardElement !== cardRef.current) {
                gsap.to(cardElement, {
                  filter: "brightness(0.5) blur(5px)",
                  force3D: true,
                  duration: 0.5,
                  ease: "expo.inOut",
                });
              }
            });
          },
          onComplete: () => {
            descriptionTween.play();
          },
        }
      );

      //   link "See More"
      const linkTween = gsap.fromTo(
        linkRef.current,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.inOut",
          paused: true,
        }
      );

      //   icon
      const iconTween = gsap.fromTo(
        iconRef.current,
        {
          scale: 1,
        },
        {
          scale: 1.25,
          duration: 0.3,
          ease: "power2.inOut",
          paused: true,
        }
      );

      //  title
      const titleTween = gsap.fromTo(
        titleRef.current,
        {
          fontSize: "1.25rem",
        },
        {
          fontSize: "1.875rem",
          duration: 0.5,
          ease: "power2.inOut",
          paused: true,
        }
      );

      const descriptionTween = gsap.fromTo(
        descriptionRef.current,
        {
          height: 0,
          y: 200,
          opacity: 0,
        },
        {
          height: "auto",
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.inOut",
          paused: true,
        }
      );

      // active animation
      cardRef.current?.addEventListener("mouseenter", () => {
        cardTween.play();
        linkTween.play();
        iconTween.play();
        titleTween.play();
      });

      //reverse animation
      cardRef.current?.addEventListener("mouseleave", () => {
        cardTween.reverse();
        linkTween.reverse();
        iconTween.reverse();
        titleTween.reverse();
        descriptionTween.reverse();
        const allCards = document.querySelectorAll(".card-info");
        allCards.forEach((cardElement) => {
          if (cardElement !== cardRef.current) {
            gsap.to(cardElement, {
              filter: "brightness(0.75) blur(0)",
              force3D: true,
              duration: 0.5,
              ease: "expo.out",
            });
          }
        });
      });
    },
    { scope: cardRef }
  );

  return (
    <div
      ref={cardRef}
      style={{
        backgroundImage: `url(${card.image.src})
      `,
      }}
      className="card-info p-[2%] group w-[20%] h-[90%] bg-cover bg-center rounded-lg overflow-hidden flex flex-col justify-between shadow-inner will-change-transform     "
    >
      <div className="link text-[#2f823e] text-xl font-medium w-full flex justify-end gap-3 items-center ">
        <Link ref={linkRef} href="/" className=" hover:underline   ">
          See More
        </Link>
        <CircleArrowOutUpRight ref={iconRef} className="" />
      </div>
      <div className="card-content">
        <h2 ref={titleRef} className="font-bold text-xl leading-loose  ">
          {card.name}
        </h2>
        <p ref={descriptionRef}>{card.description}</p>
      </div>
    </div>
  );
};

export default Card;
