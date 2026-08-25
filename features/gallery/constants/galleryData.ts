export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Currently awaiting gallery assets to be finalized in IMAGE_MANIFEST.md.
 * This array is intentionally left empty to trigger the "Awaiting Visuals" state,
 * adhering to the architecture-consistent pending state constraint.
 */
export const galleryData: GalleryImage[] = [];
