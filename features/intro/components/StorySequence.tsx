// features/intro/components/StorySequence.tsx
"use client";

import { motion } from "framer-motion";
import { introContent } from "@/features/intro/constants/introContent";
import { fadeVariant } from "@/features/intro/animations/introVariants";
import { INTRO_TIMELINE } from "@/features/intro/constants/introTimeline";

/**
 * Renders the story sentences with a slow, cinematic fade-in stagger.
 */
export function StorySequence() {
  const containerVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: INTRO_TIMELINE.storyStagger / 1000, // convert ms to seconds for Framer Motion
      },
    },
  };

  return (
    <motion.div
      className="mt-8 space-y-6 text-center text-2xl md:text-3xl font-light tracking-wide text-white/90"
      variants={containerVariant}
      initial="hidden"
      animate="visible"
    >
      {introContent.story.map((line, idx) => (
        <motion.div key={idx} variants={fadeVariant}>
          {line}
        </motion.div>
      ))}
    </motion.div>
  );
}
