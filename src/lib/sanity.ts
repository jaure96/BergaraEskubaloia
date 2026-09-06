import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url'

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID ?? '',
  dataset: import.meta.env.VITE_SANITY_DATASET ?? 'production',
  useCdn: true,
  apiVersion: '2025-06-24',
})

const builder = createImageUrlBuilder(client)

export const urlFor = (source: SanityImageSource) => builder.image(source)
