import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />
      
      {/* Header */}
      <div className="pt-24 lg:pt-32 pb-12">
        <div className="container-custom px-4 text-center">
          <h1 className="text-[24px] lg:text-[32px] font-bold uppercase tracking-[0.3em] text-black">
            ABOUT US
          </h1>
          <div className="mt-4 h-1 w-12 bg-black mx-auto" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom px-4 lg:px-10 py-12 max-w-5xl mx-auto">
        <div className="space-y-12">
          {/* Top Image */}
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-gray-50">
             {/* Using a premium Rubans-style wide banner */}
             <Image 
                src="https://rubans.in/cdn/shop/files/Picture_1.png?v=1738763520"
                alt="Orvexa Brand"
                fill
                className="object-cover"
             />
          </div>

          {/* Story Text */}
          <div className="space-y-8 text-center lg:text-left">
            <h2 className="text-[20px] font-bold uppercase tracking-widest text-black mb-6">Our Story</h2>
            <div className="space-y-6 text-[14px] text-gray-600 leading-[1.8] tracking-wide uppercase">
              <p>
                Orvexa Group Pvt Ltd was formed with a passion for serving people with the latest trend-setting Fashion Jewellery Accessories. In the year 2012, Orvexa created a milestone by launching its first flagship jewellery store in the heart of Bangalore.
              </p>
              <p>
                Over the years, Orvexa has expanded its presence across multiple cities, including Hyderabad and Cochin. We ventured into online jewellery shopping to make it a one-stop destination for all your imitation jewellery and accessory requirements. Headquartered in Bangalore, India, Orvexa offers a wide range of accessories from head to toe at very affordable prices.
              </p>
              <p>
                Our focus is to have a strong global presence and become the most loved Fashion Brand in the world. Orvexa offers both ethnic and western jewellery which are stylish, classy, trendy, and have a traditional touch. Our energetic and efficient team goes through the humongous task of selecting from thousands of accessories—from rings, earrings, necklaces, bracelets, bangles, and anklets to nose pins and head jewellery—based on season, style, trend, and quality.
              </p>
              <p>
                We have a talented in-house creative team that churns out new designs every month, featuring multiple collections each year to fulfill the accessory needs of every woman. Every piece of Orvexa Jewellery is unique, handpicked, and quality checked because we believe you deserve the best.
              </p>
            </div>
          </div>

          {/* Stats/Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-gray-100 text-center">
            <div className="space-y-4">
              <h3 className="text-[16px] font-bold uppercase tracking-widest text-black">Our Vision</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed uppercase tracking-widest">
                To be the global leader in premium fashion jewellery, empowering women to express their unique style with confidence and grace.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-[16px] font-bold uppercase tracking-widest text-black">Our Promise</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed uppercase tracking-widest">
                Quality, transparency, and a customer experience that is as premium as our jewellery. We handpick every stone and inspect every link.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
