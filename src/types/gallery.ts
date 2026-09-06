export type GalleryCategory = 'teams' | 'matches' | 'training' | 'events'

export interface GalleryItem {
  id: string
  category: GalleryCategory
  label: string
  aspectRatio: string
}
