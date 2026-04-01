'use client';

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/layout/Hero";
import { CircularCategories } from "@/components/layout/CircularCategories";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { WhatsNew } from "@/components/sections/WhatsNew";
import { EmeraldsFocus } from "@/components/sections/EmeraldsFocus";
import { Handpicked } from "@/components/sections/Handpicked";
import { CategorySection } from "@/components/layout/CategorySection";
import { TrendingBanner } from "@/components/layout/TrendingBanner";
import { ShopByBudget } from "@/components/sections/ShopByBudget";
import { SeasonTrends } from "@/components/sections/SeasonTrends";
import { FeaturedIn } from "@/components/sections/FeaturedIn";

export default function Home() {
  return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        
        <section className="py-8 bg-white overflow-hidden">
          <CircularCategories />
        </section>

        <NewArrivals />
        
        <TrendingBanner />

        <WhatsNew />

        <EmeraldsFocus />

        <SeasonTrends />

        <Handpicked />

        <ShopByBudget />
        
        <div className="py-12">
          <CategorySection />
        </div>
        
        <FeaturedIn />
        
        <Footer />
      </main>
  );
}
