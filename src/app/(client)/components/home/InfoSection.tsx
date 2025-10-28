import Marquee from "@/app/(client)/components/home/Marquee";
import React from "react";
import dau_goi from "@/app/(client)/assets/home/dau_goi.png";
import Card from "@/app/(client)/components/shared-component/Card";
type Props = {};

const InfoSection = (props: Props) => {
  const cards = [
    {
      index: 1,
      name: "Dau goi",
      image: dau_goi,
      description:
        "At GreenHarvest, we bring nature's finest organic products to your daily life. Working with trusted local farmers, we deliver premium, chemical-free goods that support both your wellbeing and our planet's health. Quality, sustainability, and transparency are at the heart of everything we do",
    },
    {
      index: 2,
      name: "Dau goi",
      image: dau_goi,
      description:
        "At GreenHarvest, we bring nature's finest organic products to your daily life. Working with trusted local farmers, we deliver premium, chemical-free goods that support both your wellbeing and our planet's health. Quality, sustainability, and transparency are at the heart of everything we do",
    },
    {
      index: 3,
      name: "Dau goi",
      image: dau_goi,
      description:
        "At GreenHarvest, we bring nature's finest organic products to your daily life. Working with trusted local farmers, we deliver premium, chemical-free goods that support both your wellbeing and our planet's health. Quality, sustainability, and transparency are at the heart of everything we do",
    },
    {
      index: 4,
      name: "Dau goi",
      image: dau_goi,
      description:
        "At GreenHarvest, we bring nature's finest organic products to your daily life. Working with trusted local farmers, we deliver premium, chemical-free goods that support both your wellbeing and our planet's health. Quality, sustainability, and transparency are at the heart of everything we do",
    },
  ];
  return (
    <div>
      <Marquee />
      <div className="cards-info w-[80%] h-[80vh] mx-auto flex gap-4 text-white justify-center items-center">
        {cards.map((card) => {
          return <Card key={card.index} card={card} />;
        })}
      </div>
    </div>
  );
};

export default InfoSection;
