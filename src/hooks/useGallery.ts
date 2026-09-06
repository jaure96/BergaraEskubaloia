import { useSanity } from './useSanity'
import type { SanityGalleryItem } from '@/types/sanity'

const GALLERY_QUERY = `*[_type == "galleryItem"] | order(order asc) {
  _id, image, label, category
}`

export const useGallery = () => useSanity<SanityGalleryItem>(GALLERY_QUERY)
