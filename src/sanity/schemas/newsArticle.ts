import { defineField, defineType } from 'sanity'

export const newsArticleSchema = defineType({
  name: 'newsArticle',
  title: 'Albistea / Noticia',
  type: 'document',
  fields: [
    defineField({ name: 'title_eu', type: 'string', title: 'Izenburua (Euskara)', validation: (Rule) => Rule.required() }),
    defineField({ name: 'title_es', type: 'string', title: 'Título (Castellano)', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug (URL)',
      options: { source: 'title_eu', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      title: 'Argitalpen data / Fecha de publicación',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Kategoria / Categoría',
      options: { list: ['club', 'match', 'event'], layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'mainImage', type: 'image', title: 'Argazkia / Imagen principal', options: { hotspot: true } }),
    defineField({ name: 'excerpt_eu', type: 'text', title: 'Laburpena (Euskara)', rows: 3 }),
    defineField({ name: 'excerpt_es', type: 'text', title: 'Resumen (Castellano)', rows: 3 }),
    defineField({ name: 'body_eu', type: 'array', of: [{ type: 'block' }], title: 'Testua (Euskara)' }),
    defineField({ name: 'body_es', type: 'array', of: [{ type: 'block' }], title: 'Texto (Castellano)' }),
  ],
  preview: {
    select: { title: 'title_eu', subtitle: 'publishedAt', media: 'mainImage' },
  },
})
