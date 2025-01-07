import BannerSection from "@/app/(client)/components/home/BannerSection";
import BestSellerSection from "@/app/(client)/components/home/BestSellerSection";
import InfoSection from "@/app/(client)/components/home/InfoSection";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <BannerSection />
      <InfoSection />
      <BestSellerSection />
    </div>
  );
};

export default HomePage;
