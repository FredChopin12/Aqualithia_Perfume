"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { products } from "@/data/products";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-mist/5 rounded-full blur-3xl animate-drift" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-drift" style={{ animationDelay: "-7s" }} />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-skyland-primary/5 rounded-full blur-3xl animate-mist" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-32 md:py-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gold text-xs tracking-[0.4em] uppercase mb-6 font-medium"
            >
              Luxury Fragrance Collection
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-pearl font-medium leading-tight mb-6"
            >
              AQUALITHIA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="font-serif text-xl md:text-2xl text-gold/90 italic mb-6"
            >
              Discover the Scent of Every Land
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-silver/60 text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10"
            >
              A luxury perfume collection inspired by mystical islands, fresh
              rivers, deep forests, soft clouds, and the graceful freedom of
              birds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button href="/collection" size="lg">
                Explore Collection
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Pre-Order Now
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-b from-gold/10 via-transparent to-transparent rounded-full blur-3xl" />
              <div className="animate-float-slow">
                <Image
                  src={products[0].images.hero}
                  alt="AQUALITHIA Skyland"
                  width={500}
                  height={500}
                  className="relative z-10 object-contain w-full h-auto drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-silver/30 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-px h-8 bg-gradient-to-b from-gold/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
