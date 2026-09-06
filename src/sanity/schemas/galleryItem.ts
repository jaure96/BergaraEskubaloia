import { defineField, defineType } from 'sanity'

export const galleryItemSchema = defineType({
  name: 'galleryItem',
  title: 'Galeria Argazkia / Foto de Galería',
  type: 'document',
  fields: [
    defineField({ name: 'image', type: 'image', title: 'Argazkia / Imagen', options: { hotspot: true }, validation: (Rule) => Rule.required() }),
    defineField({ name: 'label', type: 'string', title: 'Etiketa / Etiqueta' }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Kategoria / Categoría',
      options: { list: ['teams', 'matches', 'training', 'events'], layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'order', type: 'number', title: 'Ordena / Orden', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'category', media: 'image' },
  },
})
