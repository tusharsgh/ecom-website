"use client";

import Image from "next/image";
import { useCart } from "@/app/context/CartContext";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Traditional Metal Bowls",
    price: 5400,
    image: "/bowl.png"
  },
  {
    id: 2,
    name: "Handcrafted Metallic Planter",
    price: 3800,
    image: "/planter_metal.png"
  },
  {
    id: 3,
    name: "Intricate Candle Luminary",
    price: 2400,
    image: "/luminary_metal.png"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Home() {
  const { addToCart } = useCart();

  return (
    <main>
      {/* Hero Section */}
      <motion.section 
        className="relative min-h-[90vh] flex items-center justify-center text-center pt-20 bg-[var(--color-bg)] bg-[url('/godai_hero.png')] bg-contain bg-top bg-no-repeat bg-scroll"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
      </motion.section>

      {/* Intro Section (Second Place) */}
      <section className="w-full max-w-4xl mx-auto px-4 md:px-8 text-center py-24">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-xl md:text-2xl leading-relaxed text-[var(--color-text)] font-serif"
        >
          Namaste from Godai Studios, a timeless tribute to India's rich heritage, where each intricately hand-painted and handcrafted metal piece becomes a canvas echoing the vibrant tapestry of the nation's culture. It stands as a tribute to the masterful artisans who breathe life into their craft, transforming each creation into a jubilation of both artistry and tradition.
        </motion.p>
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 border-b border-[var(--color-text)] pb-1 text-xs tracking-[0.15em] uppercase text-[var(--color-text)] hover:opacity-70 transition-opacity"
          onClick={() => {
            document.getElementById("bespoke").scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Explore
        </motion.button>
      </section>

      {/* Bespoke Full-Width Section (Third Place) */}
      <section id="bespoke" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/bespoke.png" 
          alt="Bespoke Blueprint" 
          fill 
          className="object-cover -z-10" 
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <h2 className="text-4xl md:text-5xl mb-6 font-serif tracking-widest">Bespoke</h2>
            <p className="text-lg md:text-xl leading-relaxed opacity-90">
              We handle the dynamic evolution of artistry inspired by your individuality. Our dedicated team seamlessly coordinates and guides you through the design process, whether online or offline. Let's weave your vision into a unique masterpiece together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Handcrafted Full-Width Section (Second in line) */}
      <section id="handcrafted" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/handcrafted.png" 
          alt="Handcrafted artisan" 
          fill 
          className="object-cover -z-10" 
        />
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-8 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl mb-6 font-serif tracking-widest"
          >
            Handcrafted
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl leading-relaxed opacity-90"
          >
            At Godai Studios, every piece is a testament to artisanal devotion. Hand-painted by our artists, each artwork radiates elegance. Our metalsmiths from all over India forge uniquely shaped designs, blending cultural heritage and craftsmanship in every piece.
          </motion.p>
        </div>
      </section>

      {/* Traditional Metals Section */}
      <section id="traditional-metals" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0 -z-10"
        >
          <Image 
            src="/traditional_metals.png" 
            alt="Traditional Metals" 
            fill 
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-8 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl md:text-5xl mb-6 font-serif tracking-widest"
          >
            Traditional Metals
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl leading-relaxed opacity-90"
          >
            We prioritize incorporating metals with Ayurvedic benefits into our designs. Primarily using Bronze/Kansa and Brass/Pital, your health takes center stage as we craft tableware that harmonizes aesthetics with holistic living.
          </motion.p>
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="w-full max-w-7xl mx-auto px-4 md:px-8 py-24">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-serif mb-16"
        >
          Our Bestsellers
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product) => (
            <motion.div variants={itemVariants} key={product.id} className="group relative bg-white border border-[var(--color-border)] overflow-hidden flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-[#f5f5f5]">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_45%] transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 translate-y-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <button 
                    className="w-full bg-[var(--color-text)] hover:bg-[var(--color-copper)] text-white px-8 py-4 text-sm tracking-widest uppercase transition-colors duration-300"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="p-4 text-left flex-grow flex flex-col justify-between">
                <h3 className="text-lg font-medium mb-2">{product.name}</h3>
                <p className="font-serif text-xl text-[var(--color-copper)]">₹{product.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Re-located Shop Collection Button */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.4 }}
           className="flex justify-center mt-16"
        >
          <button 
            className="border border-[var(--color-text)] text-[var(--color-text)] px-6 py-3 text-sm tracking-widest uppercase transition-colors duration-300 hover:bg-[var(--color-text)] hover:text-white"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Shop Full Collection
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-16 px-4 text-center border-t border-black/10 mt-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-2xl text-[var(--color-text)] mb-6">
            Made with ♥ by Godai Studios
          </p>
          <div className="flex flex-col items-center gap-3 opacity-80">
            <span className="text-xs uppercase tracking-[0.15em] text-[var(--color-text)]">Contact Us</span>
            <a 
              href="https://instagram.com/godai.studios" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[var(--color-text)] no-underline border-b border-[var(--color-text)] pb-[2px] text-lg tracking-wider hover:opacity-70 transition-opacity"
            >
              @godai.studios
            </a>
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
