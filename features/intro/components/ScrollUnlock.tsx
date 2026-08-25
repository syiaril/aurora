// features/intro/components/ScrollUnlock.tsx
"use client";

import { motion } from "framer-motion";
import { introContent } from "@/features/intro/constants/introContent";
import { scrollHintVariant } from "@/features/intro/animations/introVariants";

/**
 * Displays the scroll hint during the intro.
 * The component is rendered only when the global phase is 'intro' and the local introPhase is 'scrollHint'.
 */
export function ScrollUnlock() {
  return (
    <motion.div
      variants={scrollHintVariant}
      initial="hidden"
      animate="visible"
      className="mt-12 text-center text-lg text-white opacity-80"
    >
      {introContent.scrollHint}
    </motion.div>
  );
}
