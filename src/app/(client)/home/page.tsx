import BannerSection from "@/app/(client)/components/home/BannerSection";
import BestSellerSection from "@/app/(client)/components/home/BestSellerSection";
import DailyRoutineSection from "@/app/(client)/components/home/DailyRoutineSection";
import InfoSection from "@/app/(client)/components/home/InfoSection";
import MembershipSection from "@/app/(client)/components/home/MemberShipSection";
import NiceListSection from "@/app/(client)/components/home/NiceListSection";
import RefillProductSection from "@/app/(client)/components/home/RefillProductSection";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <BannerSection />
      <InfoSection />
      <BestSellerSection />
      <DailyRoutineSection />
      <RefillProductSection />
      <NiceListSection />
      <MembershipSection />
    </div>
  );
};

export default HomePage;
