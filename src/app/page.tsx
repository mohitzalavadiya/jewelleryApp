'use client';

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/layout/Hero";
import { CategorySection } from "@/components/layout/CategorySection";
import { FeaturedProducts } from "@/components/layout/FeaturedProducts";
import { TrendingBanner } from "@/components/layout/TrendingBanner";
import { Testimonials } from "@/components/layout/Testimonials";
import { CircularCategories } from "@/components/layout/CircularCategories";
import { CollectionBanners } from "@/components/layout/CollectionBanners";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { Handpicked } from "@/components/sections/Handpicked";
import { EmeraldsFocus } from "@/components/sections/EmeraldsFocus";
import { ShopByBudget } from "@/components/sections/ShopByBudget";
import { SeasonTrends } from "@/components/sections/SeasonTrends";
import { FeaturedIn } from "@/components/sections/FeaturedIn";

export default function Home() {
  return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="py-12 bg-brand-light"
        >
          <CircularCategories />
        </motion.section>

        <NewArrivals />
        
        <Handpicked />

        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="py-16 bg-brand-light"
        >
          <CollectionBanners />
        </motion.section>

        <EmeraldsFocus />

        <ShopByBudget />

        <SeasonTrends />
        
        <section className="py-16 bg-white">
          <FeaturedProducts />
        </section>
        
        <FeaturedIn />

        <section className="py-12 bg-brand-light">
          <TrendingBanner />
        </section>

        <section className="py-12 bg-white">
          <CategorySection />
        </section>
        
        <section className="py-12 bg-brand-light">
          <Testimonials />
        </section>
        <Footer />
      </main>
  );
}
