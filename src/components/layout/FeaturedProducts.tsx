import { motion } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const FeaturedProducts = () => {
  const featured = products.slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <Section title="Our Best Sellers" subtitle="Hand-picked For You">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
      >
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
      <div className="mt-16 text-center">
        <Link href="/category/all">
          <Button variant="outline" size="lg" className="px-12 uppercase tracking-widest text-sm">
            View All Products
          </Button>
        </Link>
      </div>
    </Section>
  );
};
