'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { GalleryImage } from '../constants/galleryData';
import { galleryContainerVariant, galleryItemVariant } from '../animations/galleryVariants';

interface ImageGridProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
}

export function ImageGrid({ images, onImageClick }: ImageGridProps) {
  return (
    <motion.div
      variants={galleryContainerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 w-full"
    >
      {images.map((img, index) => (
        <motion.div
          key={img.id}
          variants={galleryItemVariant}
          className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl bg-[#18181B] group"
          onClick={() => onImageClick(index)}
        >
          {/* 
            next/image with fill and proper sizing.
            Using lazy loading as standard per IMAGE_MANIFEST requirements.
          */}
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle overlay on hover matching Design System (Hover: subtle brightness/glow) */}
          <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/5" />
        </motion.div>
      ))}
    </motion.div>
  );
}
